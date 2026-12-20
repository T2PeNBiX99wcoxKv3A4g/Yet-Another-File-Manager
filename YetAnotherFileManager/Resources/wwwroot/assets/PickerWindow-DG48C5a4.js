import{Dt as e,I as t,Jt as n,Kt as r,O as i,Sn as a,Wt as o,Y as s,_ as ee,_n as c,a as l,b as te,dt as ne,ln as re,pn as u,r as d,u as ie,un as f,wt as ae,x as oe,y as se,yn as p}from"./panel-Co6G2Po3.js";import{J as ce,R as m,T as le,U as h,a as ue,b as de,g,k as fe,o as pe,st as me,v as he,w as _,zt as ge}from"./files-ChirYGqF.js";import{C as _e,E as v,S as ve,_ as ye,d as y,f as be,g as xe,h as Se,l as Ce,m as we,p as b,s as Te,u as Ee}from"./main-r4KYQqWg.js";import{H as x,I as De,S,T as C,V as Oe,b as w,d as T,g as ke,h as E,l as Ae,rt as D,y as je,z as O}from"./scrollbars-DXht8j6m.js";import{F as Me}from"./share-CRDOAdoS.js";import{b as Ne,i as Pe,m as Fe,y as Ie}from"./dialogs-Bjcbh0Wn.js";import{a as Le,s as Re}from"./grouping-DQZgo7fv.js";import{l as ze,s as Be}from"./storage-CPDWz4jZ.js";import{i as Ve,r as k,t as He}from"./buttons-DLuGu8S5.js";import{r as Ue,t as We}from"./dialog-BH-0RR8g.js";import{n as A}from"./inputs-Bv7C_c2g.js";import{l as Ge}from"./ssh-BtYRCJtw.js";import{t as Ke}from"./FileList-Cg02W8ZK.js";import{t as qe}from"./GalleryView-Dd44dorq.js";import{t as Je}from"./OverviewView-Rw1eXmEj.js";import{t as Ye}from"./SelectMenu-D6JXETiX.js";import{n as Xe}from"./GridSortControls-DCzg7J47.js";import{t as Ze}from"./ViewMenu-BTRTu4Qp.js";var j=a(p(),1),Qe=D();function $e(e,t){let n=new Map(t.map(e=>[O(e.path),e]));return t.every(t=>e.some(e=>O(e.fullPath)===O(t.path)))?e.map(e=>{let t=n.get(O(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var M=f();function et({initial:n=``,mode:r=`folder`,multiple:a=!1,extensions:o,types:ee,typeIndex:c=0,inline:l=!1,places:d,fileView:ie,showImages:f,visibilityVersion:p=0,save:m=!1,initialName:g=``,defaultExtension:ge=``,lastExtension:v=``,theme:ye,platform:y,onCancel:xe,onSelect:Se}){let b=re(),Te=_e(),x=Le(`picker`),w=r===`file`,T=o??[],E=ee??[],Ae=ge.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,je]=(0,j.useState)(()=>{if(E.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(c>=2&&c<=E.length)return c-1;let t=e(Ae);if(t>=0)return t;let n=g.lastIndexOf(`.`),r=n>0?e([g.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(v.length>0?[v.startsWith(`.`)?v.toLowerCase():`.${v}`.toLowerCase()]:[]);return i>=0?i:c>=1&&c<=E.length?c-1:0}),Ve=typeof D==`number`?E[D]??null:null,k=typeof D==`number`?Ve?.extensions??[]:D===`supported`?T:[],We=typeof D==`number`?D+1:0,A=(e,t=We)=>Se(e,t,k[0]??``),Ze=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),et=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Ze(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{je(e),W(t=>_t(t,typeof e==`number`?E[e]??null:null))},[P,F]=(0,j.useState)(n),[I,L]=(0,j.useState)(null),[yt,bt]=(0,j.useState)(!0),[xt,St]=(0,j.useState)(null),[R,z]=(0,j.useState)(()=>new Set),[Ct,wt]=(0,j.useState)(d??[]),[Tt,Et]=(0,j.useState)([]),[Dt,Ot]=(0,j.useState)([]),[B,V]=(0,j.useState)([]),[H,U]=(0,j.useState)([]),[kt,At]=(0,j.useState)(null),[jt,W]=(0,j.useState)(()=>{let e=k[0]??``,t=g.lastIndexOf(`.`);return e.length===0||t<=0?g:Ze(g.slice(t).toLowerCase())?g.slice(0,t)+e:g}),[G,Mt]=(0,j.useState)(null),[Nt,Pt]=(0,j.useState)(`files`),[Ft,It]=(0,j.useState)(0),[K,q]=(0,j.useState)(Be),[Lt,Rt]=(0,j.useState)(0),[zt,Bt]=(0,j.useState)(0),[Vt,Ht]=(0,j.useState)(0),[Ut,Wt]=(0,j.useState)(null),[Gt,Kt]=(0,j.useState)(null),[qt,Jt]=(0,j.useState)(0),[J,Yt]=(0,j.useState)(null),[Xt,Zt]=(0,j.useState)(()=>pe().imageStripHeight);(0,j.useEffect)(()=>{ce().then(Yt,()=>Yt(null))},[]),(0,j.useEffect)(()=>{d?wt(d):_().then(wt,()=>wt([]))},[d]),(0,j.useEffect)(()=>{de().then(Et,()=>Et([])),le().then(Ot,()=>Ot([]))},[]),(0,j.useEffect)(()=>{let e=!0;return bt(!0),St(null),z(new Set),m||W(w?``:S(P)),he(P||void 0,!0).then(t=>{e&&(L(t),F(t.path),m||W(w?``:S(t.path)),bt(!1))},t=>{e&&(St(C(t)),bt(!1))}),()=>{e=!1}},[P,Ft,w,p]),(0,j.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Rt(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Bt(0)):xe();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Qt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),$t();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Rt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||vn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,j.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Qt()):(e.button===4||e.button===9)&&(e.preventDefault(),$t())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&O(t)!==O(P)&&(V(e=>[...e,P]),U([]),Pt(`files`),F(t))},Qt=()=>{let e=B.at(-1);e!==void 0&&(V(e=>e.slice(0,-1)),U(e=>[P,...e]),F(e))},$t=()=>{let e=H[0];e!==void 0&&(U(e=>e.slice(1)),V(e=>[...e,P]),F(e))},en=(e,t)=>{if(e===`back`){let e=B[t];if(e===void 0)return;V(B.slice(0,t)),U([...B.slice(t+1),P,...H]),F(e);return}let n=H[t];n!==void 0&&(V([...B,P,...H.slice(0,t)]),U(H.slice(t+1)),F(n))};(0,j.useEffect)(()=>{if(u.available)return ke(`picker.navigation`,e=>{switch(e?.direction){case`back`:Qt();break;case`forward`:$t()}})});let X=I?.path??P,tn=I?.parent??(P?Oe(P):null),nn=(0,j.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,j.useEffect)(()=>{u.available&&X&&u.send({type:`fs.watch`,payload:{paths:[X],owner:nn}})},[X,nn]),(0,j.useEffect)(()=>{if(u.available)return()=>u.send({type:`fs.watch`,payload:{paths:[],owner:nn}})},[nn]),(0,j.useEffect)(()=>{if(!u.available||!X)return;let e=X;return ke(`fs.measure`,t=>{typeof t?.path==`string`&&O(t.path)===O(e)&&me(e).then(({sizes:t,counts:n})=>{L(r=>r&&O(r.path)===O(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let rn=(0,j.useRef)(I);rn.current=I;let an=e=>{let t=rn.current?.entries;return!t||!$e(t,e)?!1:(L(t=>{let n=t?$e(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,j.useEffect)(()=>{if(u.available&&X)return ke(`fs.changed`,e=>{typeof e?.path==`string`&&O(e.path)===O(X)&&(e.entries&&e.entries.length>0&&an(e.entries)||he(X,!0,!1,0,void 0,void 0,!0).then(e=>{L(e);let t=new Set(e.entries.map(e=>e.fullPath));z(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let on=(I?.entries??[]).filter(e=>e.isDirectory||w&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),sn=I?{...I,entries:on}:null,cn=K.open&&K.query.length>0,Z=(0,j.useMemo)(()=>cn?on.filter(e=>ze(e.name,K)).map(e=>e.fullPath):[],[cn,on,K]);(0,j.useEffect)(()=>{Bt(0)},[K.query,K.matchCase,K.regex,I?.path]);let ln=Z.length===0?-1:Math.min(zt,Z.length-1),un=(0,j.useMemo)(()=>({...K,currentPath:ln>=0?Z[ln]:null}),[K,ln,Z]),Q=J?.defaultView??pe(),dn=ie??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`],showListCategories:Q.showListCategories??!1,showGridCategories:Q.showGridCategories??!0},fn=(f??Q.showImages)&&Xe(dn.mode,I?.entries)===`list`,pn=!w||k.length===0,mn=R.size===1?[...R][0]:null,hn=mn!==null&&(I?.entries.find(e=>e.fullPath===mn)?.isDirectory??!1),gn=!m&&pn&&(hn||R.size===0&&jt.trim().length===0),$=jt.trim(),_n=$.length>0?nt($)?$:tt(X,$):null,vn=()=>{if(yt||xt)return;if(m){let e=$;if(e.length===0)return;if(!De(e,y)){Pe(b(`the_file_name_is_not_valid`));return}let t=k[0]??Ae[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=nt(e)?e+n:tt(X,e+n);Fe([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=I?.entries.find(e=>O(e.fullPath)===O(r));Mt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=a?[...R]:[...R].slice(0,1);e.length>0?A(e):_n!==null&&$!==S(X)?A([_n]):pn&&X&&Se([X])},yn=(0,j.useCallback)(e=>{z(new Set(e));let t=e.length===1&&(Oe(e[0])!==X||I?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!m&&a&&e.length>1?W(e.map(e=>`"${S(e)}"`).join(`, `)):e.length===1&&!(m&&t)?W(S(e[0])):m||W(e.length===0&&!w?S(X):``)},[X,w,I,a,m]),bn=e=>{e.length!==0&&(m?W(S(e[0])):A(e))},xn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):fe(e)},Sn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):m?W(S(e)):w&&A([e])},Cn=e=>W(e),wn=async(e,t=!1)=>{let n=Ut;if(Wt(null),!n||!X)return;let r=e===null?await Ne(X,t):await Ie(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&je(`all`),It(e=>e+1),window.setTimeout(()=>{Kt(r.path),Jt(e=>e+1)},120))},Tn=()=>{q(e=>({...e,open:!0})),Rt(e=>e+1)},En=!m&&a&&R.size>1,Dn=e=>{Bt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},On=e=>(0,M.jsxs)(ut,{children:[(0,M.jsxs)(dt,{children:[(0,M.jsx)(ft,{children:b(w||m?`file_name`:`folder_3`)}),(0,M.jsx)(pt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),vn())},placeholder:En?b(`count_items_selected`,{count:R.size}):void 0,readOnly:En,spellCheck:!1,value:jt}),w&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(ft,{children:b(`files_of_type`)}),(0,M.jsx)(Ye,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:et(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,M.jsxs)(mt,{children:[(0,M.jsx)(ht,{onClick:xe,type:`button`,children:b(`cancel`)}),(0,M.jsxs)(gt,{disabled:yt||xt!==null||(m?$.length===0:R.size===0&&$.length===0&&!pn),onClick:vn,type:`button`,children:[(0,M.jsx)(i,{size:12}),m?b(`save_as`):En?b(`select_count_files`,{count:R.size}):b(gn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,M.jsx)(we,{conflicts:[{source:G.path,destination:G.path,name:S(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:rt(G.path)}],defaultAction:J?.conflictDefaultAction??h().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;Mt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=tt(X,e);Fe([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=I?.entries.find(e=>O(e.fullPath)===O(t));Mt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:J?.conflictRememberChoice??h().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),kt&&(0,M.jsx)(Re,{items:kt.direction===`back`?[...B].reverse().map((e,t)=>({label:Te(e),icon:(0,M.jsx)(ve,{location:e}),tooltip:e,onSelect:()=>{At(null),en(`back`,B.length-1-t)}})):H.map((e,t)=>({label:Te(e),icon:(0,M.jsx)(ve,{location:e}),tooltip:e,onSelect:()=>{At(null),en(`forward`,t)}})),onClose:()=>At(null),x:kt.x,y:kt.y})]}),kn=(0,M.jsxs)(it,{$inline:l,role:`dialog`,"aria-modal":!l,children:[!l&&(0,M.jsxs)(at,{children:[(0,M.jsxs)(ot,{children:[(0,M.jsx)(s,{size:16}),b(m?`save_as`:w?`choose_a_file`:`choose_a_folder`)]}),(0,M.jsx)(He,{onClick:xe,title:b(`cancel`),type:`button`,children:(0,M.jsx)(t,{size:12})})]}),(0,M.jsxs)(st,{children:[(0,M.jsx)(Ce,{activeKind:Nt===`overview`?`home`:Nt===`gallery`?`gallery`:`files`,currentPath:X,drives:Tt,hiddenPanels:[`share`,`ssh`],hiddenViews:w?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:Ct.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(z(new Set),W(w?``:S(X)),Pt(`overview`)):e===`gallery`&&w&&(z(new Set),W(``),Pt(`gallery`))},places:Ct,recent:Dt,recentLimit:10}),(0,M.jsx)(ct,{children:Nt===`overview`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Je,{drives:Tt,theme:ye,historyVersion:0,homePath:Ct.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:w?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:yn,places:Ct,platform:y,readOnly:!0,recent:Dt,recentLimit:10,visibilityVersion:p}),On(W)]}):Nt===`gallery`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(qe,{onPick:e=>A([e]),onSelectionChange:yn,platform:y,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,visibilityVersion:p,view:{...ue(),columns:[]}}),On(W)]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(lt,{children:[(0,M.jsx)(N,{disabled:B.length===0,onClick:Qt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();At({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,M.jsx)(se,{})}),(0,M.jsx)(N,{disabled:H.length===0,onClick:$t,onContextMenu:e=>{if(H.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();At({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,M.jsx)(te,{})}),(0,M.jsx)(N,{disabled:!tn,onClick:()=>tn&&Y(tn),title:b(`up_one_level`),type:`button`,children:(0,M.jsx)(oe,{})}),(0,M.jsx)(Ee,{onNavigate:Y,path:X}),(0,M.jsx)(N,{onClick:e=>Wt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,M.jsx)(ae,{})}),(0,M.jsx)(N,{onClick:Tn,title:b(`search`),type:`button`,children:(0,M.jsx)(e,{})}),x.available&&(0,M.jsx)(N,{onClick:e=>x.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,M.jsx)(ne,{})})]}),K.open&&(0,M.jsx)(be,{current:ln,focusToken:Lt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Bt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Dn(1),onPrevious:()=>Dn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Ht(e=>e+1)}),(0,M.jsx)(Ke,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??h().confirmDelete,enableShortcuts:!0,error:xt,find:un,selectMatchesToken:Vt,imageStripHeight:Xt,loading:yt,listing:sn,onImageStripHeight:Zt,onOpen:Sn,onOpenExternally:xn,onOpenFile:Sn,onSelectEntry:bn,onRefresh:()=>It(e=>e+1),onSelectionChange:yn,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??h().openOnSingleClick,refreshToken:Ft,pendingRename:Gt,pendingRenameToken:qt,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,showDetails:!1,showImages:fn,singleSelect:!a,view:dn}),On(Cn)]})})]}),Ut&&(0,M.jsx)(Ge,{creationOnly:!0,directory:X,menu:{x:Ut.x,y:Ut.y,paths:[],background:!0},onClose:()=>Wt(null),onCreateFile:w?e=>void wn(e):void 0,onCreateFolder:e=>void wn(null,e),platform:y,shortcuts:Me()})]});return l?kn:(0,Qe.createPortal)((0,M.jsx)(Ue,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&xe()},children:kn}),document.body)}function tt(e,t){let n=x(e);return e.endsWith(n)?e+t:e+n+t}function nt(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function rt(e){let t=S(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var it=c.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:d}
    ${({$inline:e})=>e?``:ie}
`,at=c.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,ot=c.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,st=c.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,ct=c.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,lt=c.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${l}
`,N=c.button`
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
`,ut=c.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${d}
`,dt=c.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ft=c.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,pt=c(A)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,mt=c(We)`
    gap: 7px;
`,ht=c(k)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,gt=c(Ve)`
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
`,_t=30,vt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function P(){let[e,t]=(0,j.useState)(null),n=E();return(0,j.useEffect)(()=>{if(!n||!u.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,u.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,l={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&vt(e,l)?e:l)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<_t||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function F(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function I({mode:e,save:i=!1,multiple:a,extensions:s,types:c,typeIndex:l=0,initial:te,initialName:ne=``,defaultExtension:d=``,lastExtension:ie=``}){let f=re(),ae=n(),oe=y(),se=P(),[p,le]=(0,j.useState)(null),[h,ue]=(0,j.useState)(void 0),[de,fe]=(0,j.useState)(null),[me,he]=(0,j.useState)(0),_=o(T(p?.themeMode)),[_e,ve]=(0,j.useState)({}),[be,Ce]=(0,j.useState)(null),[we,Ee]=(0,j.useState)(null),[x,De]=(0,j.useState)(null),S=(0,j.useRef)(0);(0,j.useEffect)(()=>{u.send({type:`app.ready`})},[]),(0,j.useEffect)(()=>(ge(e=>new Promise(t=>{De({id:++S.current,prompt:e,resolve:t})})),()=>ge(null)),[]),(0,j.useEffect)(()=>{ce().then(le,()=>void 0),v().then(e=>ue(e.platform),()=>void 0),g().then(fe,()=>fe(null))},[]),(0,j.useEffect)(()=>{Ae(p?.accentColor,p?.secondaryColor,_)},[p?.accentColor,p?.secondaryColor,_]),(0,j.useEffect)(()=>{Te(p?.fonts)},[p?.fonts]),(0,j.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!p?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[p?.backgroundSource]),(0,j.useEffect)(()=>{w(p?.timeFormat,p?.timeFormatPattern),je(p?.relativeTime,p?.relativeTimeWindowMinutes)},[p?.timeFormat,p?.timeFormatPattern,p?.relativeTime,p?.relativeTimeWindowMinutes]);let C=p?.defaultView??pe(),Oe={mode:_e.mode??C.mode,iconSize:_e.iconSize??C.iconSize,gridSize:_e.gridSize??C.gridSize,sort:`name`,sortDescending:!1,columns:be??C.columns??[`type`,`size`,`modified`],showListCategories:C.showListCategories??!1,showGridCategories:C.showGridCategories??!0},ke=e=>ve(t=>({...t,...e})),E=de?.showHidden??p?.showHidden??!1,D=e=>{m(e).then(e=>{fe(e),le(t=>t&&{...t,showHidden:e.showHidden}),he(e=>e+1)},()=>void 0)};return(0,M.jsxs)(L,{$rounded:oe,children:[(0,M.jsx)(ye,{bounds:se,settings:p,theme:_}),(0,M.jsxs)(yt,{children:[(0,M.jsx)(bt,{children:(0,M.jsx)(ee,{size:20})}),(0,M.jsx)(xt,{...ae,children:f(i?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,M.jsx)(Ze,{autoMode:!0,defaults:pe(),onChange:ke,onColumns:Ce,onShowImages:Ee,showImages:we??C.showImages,toggles:[{id:`hidden`,label:f(`show_hidden_files`),checked:E,onChange:D}],togglesTitle:`display`,view:Oe}),(0,M.jsx)(St,{children:(0,M.jsx)(R,{onClick:()=>u.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:f(`cancel`),type:`button`,children:(0,M.jsx)(t,{size:12})})})]}),(0,M.jsx)(z,{children:(0,M.jsx)(et,{extensions:s,types:F(c),typeIndex:l,initial:te,initialName:ne,defaultExtension:d,lastExtension:ie,inline:!0,mode:e,multiple:a,platform:h,onCancel:()=>u.send({type:`pick.cancel`}),onSelect:(e,t,n)=>u.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:i,showImages:we??C.showImages,fileView:Oe,visibilityVersion:me,theme:_})}),x&&(0,M.jsx)(xe,{action:x.prompt.action,delaySeconds:x.prompt.delaySeconds,hits:x.prompt.hits,onCancel:()=>{x.resolve(!1),De(null)},onConfirm:()=>{x.resolve(!0),De(null)},permanent:x.prompt.permanent},x.id),(0,M.jsx)(Se,{}),(0,M.jsx)(b,{}),(0,M.jsx)(r,{})]})}var L=c.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,yt=c.header`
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
`,bt=c.span`
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
`,xt=c.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,St=c.div`
    display: flex;
    flex-shrink: 0;
`,R=c.button`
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
`,z=c.div`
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