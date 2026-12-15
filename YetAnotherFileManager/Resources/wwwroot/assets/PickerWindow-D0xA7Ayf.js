import{$t as e,D as t,F as n,J as r,St as ee,Tt as te,_ as ne,b as re,gn as i,in as ie,ln as ae,pn as a,r as oe,tn as o,u as s,un as c,ut as se,vn as ce,x as le,xn as l,y as ue}from"./panel-C2XFgkgh.js";import{R as u,U as de,_t as d,b as fe,et as pe,h as me,i as f,p as he,r as ge,w as _e,x as ve}from"./files-gkefBkDq.js";import{s as p}from"./main-CM_xmi44.js";import{A as m,H as h,M as g,f as _,h as v,l as ye,p as y,s as b,v as x}from"./scrollbars-TS7cogIQ.js";import{t as S}from"./notifications-C3px5vD9.js";import{V as be}from"./share-DZo7Xza7.js";import{b as xe,i as Se,m as Ce,y as we}from"./dialogs-DmUivzav.js";import{a as Te,c as Ee,i as De,n as Oe,o as C,r as ke,s as Ae,t as je,u as Me}from"./Sidebar-CMMju41d.js";import{a as Ne,s as Pe}from"./grouping-UXHAbDmk.js";import{l as Fe,s as Ie}from"./storage-DLJNkAnr.js";import{i as Le,r as w,t as Re}from"./buttons-CjnqyUoR.js";import{r as ze,t as T}from"./dialog-C_FtLOEk.js";import{n as E}from"./inputs-D-E-QWJJ.js";import{r as Be}from"./PathIcon-COR7iFVF.js";import{t as Ve}from"./FileList-DNhkrugA.js";import{t as He}from"./GalleryView-D1VJpn1f.js";import{t as Ue}from"./OverviewView-Dk8k9CLx.js";import{r as We}from"./viewColumns-BrFq8i6A.js";import{t as Ge}from"./ViewMenu-BR76VZmk.js";var D=l(ce(),1),Ke=h();function qe(e,t){let n=new Map(t.map(e=>[m(e.path),e]));return t.every(t=>e.some(e=>m(e.fullPath)===m(t.path)))?e.map(e=>{let t=n.get(m(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var O=c();function k({initial:e=``,mode:ne=`folder`,multiple:i=!1,extensions:ie,types:oe,typeIndex:o=0,inline:s=!1,places:c,fileView:ce,showImages:l,save:d=!1,initialName:p=``,defaultExtension:h=``,lastExtension:_=``,theme:ye,platform:y,onCancel:b,onSelect:De}){let C=ae(),Ae=Me(),Le=Ne(`picker`),w=ne===`file`,T=ie??[],E=oe??[],Ge=h.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[k,ut]=(0,D.useState)(()=>{if(E.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=E.length)return o-1;let t=e(Ge);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return ee>=0?ee:o>=1&&o<=E.length?o-1:0}),dt=typeof k==`number`?E[k]??null:null,j=typeof k==`number`?dt?.extensions??[]:k===`supported`?T:[],ft=typeof k==`number`?k+1:0,M=(e,t=ft)=>De(e,t,j[0]??``),pt=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),mt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},ht=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:pt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},gt=e=>{ut(e),U(t=>ht(t,typeof e==`number`?E[e]??null:null))},[N,P]=(0,D.useState)(e),[F,_t]=(0,D.useState)(null),[vt,yt]=(0,D.useState)(!0),[bt,xt]=(0,D.useState)(null),[I,L]=(0,D.useState)(()=>new Set),[St,Ct]=(0,D.useState)(c??[]),[wt,Tt]=(0,D.useState)([]),[Et,Dt]=(0,D.useState)([]),[R,z]=(0,D.useState)([]),[B,V]=(0,D.useState)([]),[Ot,H]=(0,D.useState)(null),[kt,U]=(0,D.useState)(()=>{let e=j[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:pt(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[W,At]=(0,D.useState)(null),[jt,Mt]=(0,D.useState)(`files`),[Nt,Pt]=(0,D.useState)(0),[G,K]=(0,D.useState)(Ie),[Ft,It]=(0,D.useState)(0),[Lt,Rt]=(0,D.useState)(0),[zt,Bt]=(0,D.useState)(0),[q,Vt]=(0,D.useState)(null),[Ht,Ut]=(0,D.useState)(null),[Wt,Gt]=(0,D.useState)(0),[J,Kt]=(0,D.useState)(null),[qt,Jt]=(0,D.useState)(()=>f().imageStripHeight);(0,D.useEffect)(()=>{de().then(Kt,()=>Kt(null))},[]),(0,D.useEffect)(()=>{c?Ct(c):fe().then(Ct,()=>Ct([]))},[c]),(0,D.useEffect)(()=>{me().then(Tt,()=>Tt([])),ve().then(Dt,()=>Dt([]))},[]),(0,D.useEffect)(()=>{let e=!0;return yt(!0),xt(null),L(new Set),d||U(w?``:v(N)),he(N||void 0,!0).then(t=>{e&&(_t(t),P(t.path),d||U(w?``:v(t.path)),yt(!1))},t=>{e&&(xt(x(t)),yt(!1))}),()=>{e=!1}},[N,Nt,w]),(0,D.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),It(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),Rt(0)):b();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),It(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,D.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&m(t)!==m(N)&&(z(e=>[...e,N]),V([]),Mt(`files`),P(t))},Yt=()=>{let e=R.at(-1);e!==void 0&&(z(e=>e.slice(0,-1)),V(e=>[N,...e]),P(e))},Xt=()=>{let e=B[0];e!==void 0&&(V(e=>e.slice(1)),z(e=>[...e,N]),P(e))},Zt=(e,t)=>{if(e===`back`){let e=R[t];if(e===void 0)return;z(R.slice(0,t)),V([...R.slice(t+1),N,...B]),P(e);return}let n=B[t];n!==void 0&&(z([...R,N,...B.slice(0,t)]),V(B.slice(t+1)),P(n))};(0,D.useEffect)(()=>{if(a.available)return S(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=F?.path??N,Qt=F?.parent??(N?g(N):null),$t=(0,D.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,D.useEffect)(()=>{a.available&&X&&a.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,D.useEffect)(()=>{if(a.available)return()=>a.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,D.useEffect)(()=>{if(!a.available||!X)return;let e=X;return S(`fs.measure`,t=>{typeof t?.path==`string`&&m(t.path)===m(e)&&pe(e).then(({sizes:t,counts:n})=>{_t(r=>r&&m(r.path)===m(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,D.useRef)(F);en.current=F;let tn=e=>{let t=en.current?.entries;return!t||!qe(t,e)?!1:(_t(t=>{let n=t?qe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,D.useEffect)(()=>{if(a.available&&X)return S(`fs.changed`,e=>{typeof e?.path==`string`&&m(e.path)===m(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||he(X,!0,!1,0,void 0,void 0,!0).then(e=>{_t(e);let t=new Set(e.entries.map(e=>e.fullPath));L(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(F?.entries??[]).filter(e=>e.isDirectory||w&&(j.length===0||j.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=F?{...F,entries:nn}:null,an=G.open&&G.query.length>0,Z=(0,D.useMemo)(()=>an?nn.filter(e=>Fe(e.name,G)).map(e=>e.fullPath):[],[an,nn,G]);(0,D.useEffect)(()=>{Rt(0)},[G.query,G.matchCase,G.regex,F?.path]);let on=Z.length===0?-1:Math.min(Lt,Z.length-1),sn=(0,D.useMemo)(()=>({...G,currentPath:on>=0?Z[on]:null}),[G,on,Z]),Q=J?.defaultView??f(),cn=ce??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(l??Q.showImages)&&cn.mode===`list`,un=!w||j.length===0,dn=I.size===1?[...I][0]:null,fn=dn!==null&&(F?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!d&&un&&(fn||I.size===0&&kt.trim().length===0),$=kt.trim(),mn=$.length>0?Ye($)?$:Je(X,$):null,hn=()=>{if(vt||bt)return;if(d){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Se(C(`the_file_name_is_not_valid`));return}let t=j[0]??Ge[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Ye(e)?e+n:Je(X,e+n);Ce([r]).then(e=>{if(!e[0]?.exists){M([r]);return}let t=F?.entries.find(e=>m(e.fullPath)===m(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>M([r]));return}let e=i?[...I]:[...I].slice(0,1);e.length>0?M(e):mn!==null&&$!==v(X)?M([mn]):un&&X&&De([X])},gn=(0,D.useCallback)(e=>{L(new Set(e));let t=e.length===1&&(g(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!d&&i&&e.length>1?U(e.map(e=>`"${v(e)}"`).join(`, `)):e.length===1&&!(d&&t)?U(v(e[0])):d||U(e.length===0&&!w?v(X):``)},[X,w,F,i,d]),_n=e=>{e.length!==0&&(d?U(v(e[0])):M(e))},vn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):_e(e)},yn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):d?U(v(e)):w&&M([e])},bn=e=>U(e),xn=async(e,t=!1)=>{let n=q;if(Vt(null),!n||!X)return;let r=e===null?await xe(X,t):await we(X,e);r.ok&&r.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&ut(`all`),Pt(e=>e+1),window.setTimeout(()=>{Ut(r.path),Gt(e=>e+1)},120))},Sn=()=>{K(e=>({...e,open:!0})),It(e=>e+1)},Cn=!d&&i&&I.size>1,wn=e=>{Rt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,O.jsxs)(rt,{children:[(0,O.jsxs)(it,{children:[(0,O.jsx)(at,{children:C(w||d?`file_name`:`folder_3`)}),(0,O.jsx)(ot,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?C(`count_items_selected`,{count:I.size}):void 0,readOnly:Cn,spellCheck:!1,value:kt}),w&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(at,{children:C(`files_of_type`)}),(0,O.jsx)(We,{onChange:e=>gt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:mt(e)})),{value:`all`,label:`${C(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${C(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${C(`all_files`)} (*.*)`}],value:String(k)})]})]}),(0,O.jsxs)(st,{children:[(0,O.jsx)(ct,{onClick:b,type:`button`,children:C(`cancel`)}),(0,O.jsxs)(lt,{disabled:vt||bt!==null||(d?$.length===0:I.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,O.jsx)(t,{size:12}),d?C(`save_as`):Cn?C(`select_count_files`,{count:I.size}):C(pn?`select_this_folder`:`select_this_file`)]})]}),W!==null&&(0,O.jsx)(Te,{conflicts:[{source:W.path,destination:W.path,name:v(W.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:W.size,targetModified:W.modified,targetCreated:W.created,samePath:!1,suggestedName:Xe(W.path)}],defaultAction:J?.conflictDefaultAction??u().conflictDefaultAction,move:!1,onResolve:e=>{let t=W.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Je(X,e);Ce([t]).then(e=>{if(!e[0]?.exists){M([t]);return}let n=F?.entries.find(e=>m(e.fullPath)===m(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>M([t]))}else M([t])}},remember:J?.conflictRememberChoice??u().conflictRememberChoice,subtitle:C(`an_entry_with_that_name_already_exists`),title:C(`overwrite`)}),Ot&&(0,O.jsx)(Pe,{items:Ot.direction===`back`?[...R].reverse().map((e,t)=>({label:Ae(e),icon:(0,O.jsx)(Ee,{location:e}),tooltip:e,onSelect:()=>{H(null),Zt(`back`,R.length-1-t)}})):B.map((e,t)=>({label:Ae(e),icon:(0,O.jsx)(Ee,{location:e}),tooltip:e,onSelect:()=>{H(null),Zt(`forward`,t)}})),onClose:()=>H(null),x:Ot.x,y:Ot.y})]}),En=(0,O.jsxs)(Ze,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,O.jsxs)(Qe,{children:[(0,O.jsxs)($e,{children:[(0,O.jsx)(r,{size:16}),C(d?`save_as`:w?`choose_a_file`:`choose_a_folder`)]}),(0,O.jsx)(Re,{onClick:b,title:C(`cancel`),type:`button`,children:(0,O.jsx)(n,{size:12})})]}),(0,O.jsxs)(et,{children:[(0,O.jsx)(je,{activeKind:jt===`overview`?`home`:jt===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:w?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:St.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(L(new Set),U(w?``:v(X)),Mt(`overview`)):e===`gallery`&&w&&(L(new Set),U(``),Mt(`gallery`))},places:St,recent:Et,recentLimit:10}),(0,O.jsx)(tt,{children:jt===`overview`?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Ue,{drives:wt,theme:ye,historyVersion:0,homePath:St.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:w?e=>M([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:St,platform:y,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),Tn(U)]}):jt===`gallery`?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(He,{onPick:e=>M([e]),onSelectionChange:gn,platform:y,showCheckboxes:J?.showCheckboxes??u().showCheckboxes,view:{...ge(),columns:[]}}),Tn(U)]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(nt,{children:[(0,O.jsx)(A,{disabled:R.length===0,onClick:Yt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`back`})},title:C(`back`),type:`button`,children:(0,O.jsx)(ue,{})}),(0,O.jsx)(A,{disabled:B.length===0,onClick:Xt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`forward`})},title:C(`forward`),type:`button`,children:(0,O.jsx)(re,{})}),(0,O.jsx)(A,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:C(`up_one_level`),type:`button`,children:(0,O.jsx)(le,{})}),(0,O.jsx)(Oe,{onNavigate:Y,path:X}),(0,O.jsx)(A,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:C(`new_folder_or_file`),type:`button`,children:(0,O.jsx)(ee,{})}),(0,O.jsx)(A,{onClick:Sn,title:C(`search`),type:`button`,children:(0,O.jsx)(te,{})}),Le.available&&(0,O.jsx)(A,{onClick:e=>Le.open(e.clientX,e.clientY),title:C(`selection_menu`),type:`button`,children:(0,O.jsx)(se,{})})]}),G.open&&(0,O.jsx)(ke,{current:on,focusToken:Ft,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),Rt(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,O.jsx)(Ve,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??u().confirmDelete,enableShortcuts:!0,error:bt,find:sn,selectMatchesToken:zt,imageStripHeight:qt,loading:vt,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Pt(e=>e+1),onSelectionChange:gn,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??u().openOnSingleClick,refreshToken:Nt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??u().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!i,view:cn}),Tn(bn)]})})]}),q&&(0,O.jsx)(Be,{creationOnly:!0,directory:X,menu:{x:q.x,y:q.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:w?e=>void xn(e):void 0,onCreateFolder:e=>void xn(null,e),platform:y,shortcuts:be()})]});return s?En:(0,Ke.createPortal)((0,O.jsx)(ze,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&b()},children:En}),document.body)}function Je(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Ye(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Xe(e){let t=v(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Ze=i.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:oe}
    ${({$inline:e})=>e?``:s}
`,Qe=i.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,$e=i.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,et=i.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,tt=i.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,nt=i.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,A=i.button`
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
`,rt=i.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,it=i.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,at=i.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ot=i(E)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,st=i(T)`
    gap: 7px;
`,ct=i(w)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,lt=i(Le)`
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
`;function ut(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function dt({mode:t,save:r=!1,multiple:ee,extensions:te,types:re,typeIndex:i=0,initial:oe,initialName:s=``,defaultExtension:c=``,lastExtension:se=``}){let ce=ae(),le=ie(),[l,ue]=(0,D.useState)(null),[u,fe]=(0,D.useState)(void 0),pe=e(ye(l?.themeMode)),[me,he]=(0,D.useState)({}),[ge,_e]=(0,D.useState)(null),[ve,m]=(0,D.useState)(null),[h,g]=(0,D.useState)(null),v=(0,D.useRef)(0);(0,D.useEffect)(()=>{a.send({type:`app.ready`})},[]),(0,D.useEffect)(()=>(d(e=>new Promise(t=>{g({id:++v.current,prompt:e,resolve:t})})),()=>d(null)),[]),(0,D.useEffect)(()=>{de().then(ue,()=>void 0),p().then(e=>fe(e.platform),()=>void 0)},[]),(0,D.useEffect)(()=>{b(l?.accentColor,l?.secondaryColor,pe)},[l?.accentColor,l?.secondaryColor,pe]),(0,D.useEffect)(()=>{y(l?.timeFormat,l?.timeFormatPattern),_(l?.relativeTime,l?.relativeTimeWindowMinutes)},[l?.timeFormat,l?.timeFormatPattern,l?.relativeTime,l?.relativeTimeWindowMinutes]);let x=l?.defaultView??f(),S={mode:me.mode??x.mode,iconSize:me.iconSize??x.iconSize,gridSize:me.gridSize??x.gridSize,sort:`name`,sortDescending:!1,columns:ge??x.columns??[`type`,`size`,`modified`]},be=e=>he(t=>({...t,...e}));return(0,O.jsxs)(j,{children:[(0,O.jsxs)(ft,{children:[(0,O.jsx)(M,{children:(0,O.jsx)(ne,{size:17})}),(0,O.jsx)(pt,{...le,children:ce(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,O.jsx)(Ge,{defaults:f(),onChange:be,onColumns:_e,onShowImages:m,showImages:ve??x.showImages,view:S}),(0,O.jsx)(mt,{children:(0,O.jsx)(ht,{onClick:()=>a.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ce(`cancel`),type:`button`,children:(0,O.jsx)(n,{size:12})})})]}),(0,O.jsx)(gt,{children:(0,O.jsx)(k,{extensions:te,types:ut(re),typeIndex:i,initial:oe,initialName:s,defaultExtension:c,lastExtension:se,inline:!0,mode:t,multiple:ee,platform:u,onCancel:()=>a.send({type:`pick.cancel`}),onSelect:(e,t,n)=>a.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:ve??x.showImages,fileView:S,theme:pe})}),h&&(0,O.jsx)(Ae,{action:h.prompt.action,delaySeconds:h.prompt.delaySeconds,hits:h.prompt.hits,onCancel:()=>{h.resolve(!1),g(null)},onConfirm:()=>{h.resolve(!0),g(null)},permanent:h.prompt.permanent},h.id),(0,O.jsx)(C,{}),(0,O.jsx)(De,{}),(0,O.jsx)(o,{})]})}var j=i.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,ft=i.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,M=i.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,pt=i.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mt=i.div`
    display: flex;
    flex-shrink: 0;
`,ht=i.button`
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
`,gt=i.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{dt as PickerWindow};