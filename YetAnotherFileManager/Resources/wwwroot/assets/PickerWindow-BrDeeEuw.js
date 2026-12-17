import{Ct as e,D as t,Et as n,F as r,J as i,Sn as a,_ as o,_n as s,a as ee,an as te,b as ne,dn as c,en as l,in as u,mn as d,nn as re,r as ie,u as f,un as ae,ut as oe,x as se,y as ce,yn as p}from"./panel-DKdNYOhl.js";import{E as le,J as ue,St as de,T as fe,U as m,a as h,at as pe,b as me,k as he,o as g,v as ge}from"./files-DBs2V0AQ.js";import{i as _,s as _e}from"./main-C4WXkmvk.js";import{A as ve,F as ye,G as v,I as y,N as b,a as be,g as x,l as S,m as xe,p as Se,r as C,u as Ce,y as we}from"./theme-C_Jy-nGJ.js";import{V as Te}from"./share-D3Y8NS5D.js";import{b as Ee,i as De,m as Oe,y as ke}from"./dialogs-B1ya5D0J.js";import{a as Ae,c as w,d as je,i as T,l as Me,n as Ne,o as Pe,r as Fe,s as E,t as Ie}from"./Sidebar-Pg0uzmn9.js";import{a as Le,s as Re}from"./grouping-D9chPFPi.js";import{l as ze,s as Be}from"./storage-CGuwuHcg.js";import{i as Ve,r as He,t as Ue}from"./buttons-Ja-JSGXP.js";import{r as We,t as D}from"./dialog-BCIjyc9t.js";import{n as Ge}from"./inputs-C8bjj323.js";import{r as Ke}from"./PathIcon-DAQN4P72.js";import{t as qe}from"./FileList-CO8hHwnI.js";import{t as Je}from"./GalleryView-Dw-ZO6JP.js";import{t as Ye}from"./OverviewView-CoRYBBGF.js";import{s as Xe}from"./viewColumns-BY2KRl8S.js";import{t as O}from"./ViewMenu-xifWNo5b.js";var k=a(p(),1),Ze=v();function Qe(e,t){let n=new Map(t.map(e=>[b(e.path),e]));return t.every(t=>e.some(e=>b(e.fullPath)===b(t.path)))?e.map(e=>{let t=n.get(b(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var A=c();function $e({initial:a=``,mode:o=`folder`,multiple:s=!1,extensions:ee,types:te,typeIndex:c=0,inline:l=!1,places:u,fileView:re,showImages:ie,save:f=!1,initialName:p=``,defaultExtension:de=``,lastExtension:_=``,theme:_e,platform:v,onCancel:y,onSelect:be}){let S=ae(),xe=je(),Se=Le(`picker`),C=o===`file`,w=ee??[],T=te??[],Pe=de.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,Ve]=(0,k.useState)(()=>{if(T.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:T.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(c>=2&&c<=T.length)return c-1;let t=e(Pe);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:c>=1&&c<=T.length?c-1:0}),He=typeof E==`number`?T[E]??null:null,D=typeof E==`number`?He?.extensions??[]:E===`supported`?w:[],Ge=typeof E==`number`?E+1:0,O=(e,t=Ge)=>be(e,t,D[0]??``),$e=e=>T.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),gt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:$e(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{Ve(e),W(t=>_t(t,typeof e==`number`?T[e]??null:null))},[M,N]=(0,k.useState)(a),[P,F]=(0,k.useState)(null),[yt,bt]=(0,k.useState)(!0),[I,xt]=(0,k.useState)(null),[L,R]=(0,k.useState)(()=>new Set),[St,Ct]=(0,k.useState)(u??[]),[wt,Tt]=(0,k.useState)([]),[Et,Dt]=(0,k.useState)([]),[z,B]=(0,k.useState)([]),[V,H]=(0,k.useState)([]),[Ot,U]=(0,k.useState)(null),[kt,W]=(0,k.useState)(()=>{let e=D[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:$e(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[G,At]=(0,k.useState)(null),[jt,Mt]=(0,k.useState)(`files`),[Nt,Pt]=(0,k.useState)(0),[K,q]=(0,k.useState)(Be),[Ft,It]=(0,k.useState)(0),[Lt,Rt]=(0,k.useState)(0),[zt,Bt]=(0,k.useState)(0),[Vt,Ht]=(0,k.useState)(null),[Ut,Wt]=(0,k.useState)(null),[Gt,Kt]=(0,k.useState)(0),[J,qt]=(0,k.useState)(null),[Jt,Yt]=(0,k.useState)(()=>g().imageStripHeight);(0,k.useEffect)(()=>{ue().then(qt,()=>qt(null))},[]),(0,k.useEffect)(()=>{u?Ct(u):fe().then(Ct,()=>Ct([]))},[u]),(0,k.useEffect)(()=>{me().then(Tt,()=>Tt([])),le().then(Dt,()=>Dt([]))},[]),(0,k.useEffect)(()=>{let e=!0;return bt(!0),xt(null),R(new Set),f||W(C?``:x(M)),ge(M||void 0,!0).then(t=>{e&&(F(t),N(t.path),f||W(C?``:x(t.path)),bt(!1))},t=>{e&&(xt(we(t)),bt(!1))}),()=>{e=!1}},[M,Nt,C]),(0,k.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),It(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Rt(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Xt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Zt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),It(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||gn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,k.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Xt()):(e.button===4||e.button===9)&&(e.preventDefault(),Zt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&b(t)!==b(M)&&(B(e=>[...e,M]),H([]),Mt(`files`),N(t))},Xt=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[M,...e]),N(e))},Zt=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,M]),N(e))},Qt=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),M,...V]),N(e);return}let n=V[t];n!==void 0&&(B([...z,M,...V.slice(0,t)]),H(V.slice(t+1)),N(n))};(0,k.useEffect)(()=>{if(d.available)return Ce(`picker.navigation`,e=>{switch(e?.direction){case`back`:Xt();break;case`forward`:Zt()}})});let X=P?.path??M,$t=P?.parent??(M?ye(M):null),en=(0,k.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,k.useEffect)(()=>{d.available&&X&&d.send({type:`fs.watch`,payload:{paths:[X],owner:en}})},[X,en]),(0,k.useEffect)(()=>{if(d.available)return()=>d.send({type:`fs.watch`,payload:{paths:[],owner:en}})},[en]),(0,k.useEffect)(()=>{if(!d.available||!X)return;let e=X;return Ce(`fs.measure`,t=>{typeof t?.path==`string`&&b(t.path)===b(e)&&pe(e).then(({sizes:t,counts:n})=>{F(r=>r&&b(r.path)===b(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let tn=(0,k.useRef)(P);tn.current=P;let nn=e=>{let t=tn.current?.entries;return!t||!Qe(t,e)?!1:(F(t=>{let n=t?Qe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,k.useEffect)(()=>{if(d.available&&X)return Ce(`fs.changed`,e=>{typeof e?.path==`string`&&b(e.path)===b(X)&&(e.entries&&e.entries.length>0&&nn(e.entries)||ge(X,!0,!1,0,void 0,void 0,!0).then(e=>{F(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let rn=(P?.entries??[]).filter(e=>e.isDirectory||C&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),an=P?{...P,entries:rn}:null,on=K.open&&K.query.length>0,Z=(0,k.useMemo)(()=>on?rn.filter(e=>ze(e.name,K)).map(e=>e.fullPath):[],[on,rn,K]);(0,k.useEffect)(()=>{Rt(0)},[K.query,K.matchCase,K.regex,P?.path]);let sn=Z.length===0?-1:Math.min(Lt,Z.length-1),cn=(0,k.useMemo)(()=>({...K,currentPath:sn>=0?Z[sn]:null}),[K,sn,Z]),Q=J?.defaultView??g(),ln=re??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},un=(ie??Q.showImages)&&ln.mode===`list`,dn=!C||D.length===0,fn=L.size===1?[...L][0]:null,pn=fn!==null&&(P?.entries.find(e=>e.fullPath===fn)?.isDirectory??!1),mn=!f&&dn&&(pn||L.size===0&&kt.trim().length===0),$=kt.trim(),hn=$.length>0?tt($)?$:et(X,$):null,gn=()=>{if(yt||I)return;if(f){let e=$;if(e.length===0)return;if(!ve(e,v)){De(S(`the_file_name_is_not_valid`));return}let t=D[0]??Pe[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=tt(e)?e+n:et(X,e+n);Oe([r]).then(e=>{if(!e[0]?.exists){O([r]);return}let t=P?.entries.find(e=>b(e.fullPath)===b(r));At({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>O([r]));return}let e=s?[...L]:[...L].slice(0,1);e.length>0?O(e):hn!==null&&$!==x(X)?O([hn]):dn&&X&&be([X])},_n=(0,k.useCallback)(e=>{R(new Set(e));let t=e.length===1&&(ye(e[0])!==X||P?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&s&&e.length>1?W(e.map(e=>`"${x(e)}"`).join(`, `)):e.length===1&&!(f&&t)?W(x(e[0])):f||W(e.length===0&&!C?x(X):``)},[X,C,P,s,f]),vn=e=>{e.length!==0&&(f?W(x(e[0])):O(e))},yn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):he(e)},bn=e=>{P?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?W(x(e)):C&&O([e])},xn=e=>W(e),Sn=async(e,t=!1)=>{let n=Vt;if(Ht(null),!n||!X)return;let r=e===null?await Ee(X,t):await ke(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&Ve(`all`),Pt(e=>e+1),window.setTimeout(()=>{Wt(r.path),Kt(e=>e+1)},120))},Cn=()=>{q(e=>({...e,open:!0})),It(e=>e+1)},wn=!f&&s&&L.size>1,Tn=e=>{Rt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},En=e=>(0,A.jsxs)(lt,{children:[(0,A.jsxs)(ut,{children:[(0,A.jsx)(dt,{children:S(C||f?`file_name`:`folder_3`)}),(0,A.jsx)(ft,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),gn())},placeholder:wn?S(`count_items_selected`,{count:L.size}):void 0,readOnly:wn,spellCheck:!1,value:kt}),C&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(dt,{children:S(`files_of_type`)}),(0,A.jsx)(Xe,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:T.length>0?[...T.map((e,t)=>({value:String(t),label:gt(e)})),{value:`all`,label:`${S(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${S(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${S(`all_files`)} (*.*)`}],value:String(E)})]})]}),(0,A.jsxs)(pt,{children:[(0,A.jsx)(mt,{onClick:y,type:`button`,children:S(`cancel`)}),(0,A.jsxs)(ht,{disabled:yt||I!==null||(f?$.length===0:L.size===0&&$.length===0&&!dn),onClick:gn,type:`button`,children:[(0,A.jsx)(t,{size:12}),f?S(`save_as`):wn?S(`select_count_files`,{count:L.size}):S(mn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,A.jsx)(Ae,{conflicts:[{source:G.path,destination:G.path,name:x(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:nt(G.path)}],defaultAction:J?.conflictDefaultAction??m().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;At(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=et(X,e);Oe([t]).then(e=>{if(!e[0]?.exists){O([t]);return}let n=P?.entries.find(e=>b(e.fullPath)===b(t));At({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>O([t]))}else O([t])}},remember:J?.conflictRememberChoice??m().conflictRememberChoice,subtitle:S(`an_entry_with_that_name_already_exists`),title:S(`overwrite`)}),Ot&&(0,A.jsx)(Re,{items:Ot.direction===`back`?[...z].reverse().map((e,t)=>({label:xe(e),icon:(0,A.jsx)(Me,{location:e}),tooltip:e,onSelect:()=>{U(null),Qt(`back`,z.length-1-t)}})):V.map((e,t)=>({label:xe(e),icon:(0,A.jsx)(Me,{location:e}),tooltip:e,onSelect:()=>{U(null),Qt(`forward`,t)}})),onClose:()=>U(null),x:Ot.x,y:Ot.y})]}),Dn=(0,A.jsxs)(rt,{$inline:l,role:`dialog`,"aria-modal":!l,children:[!l&&(0,A.jsxs)(it,{children:[(0,A.jsxs)(at,{children:[(0,A.jsx)(i,{size:16}),S(f?`save_as`:C?`choose_a_file`:`choose_a_folder`)]}),(0,A.jsx)(Ue,{onClick:y,title:S(`cancel`),type:`button`,children:(0,A.jsx)(r,{size:12})})]}),(0,A.jsxs)(ot,{children:[(0,A.jsx)(Ie,{activeKind:jt===`overview`?`home`:jt===`gallery`?`gallery`:`files`,currentPath:X,drives:wt,hiddenPanels:[`share`],hiddenViews:C?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:St.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(C?``:x(X)),Mt(`overview`)):e===`gallery`&&C&&(R(new Set),W(``),Mt(`gallery`))},places:St,recent:Et,recentLimit:10}),(0,A.jsx)(st,{children:jt===`overview`?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ye,{drives:wt,theme:_e,historyVersion:0,homePath:St.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:C?e=>O([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:_n,places:St,platform:v,readOnly:!0,recent:Et,recentLimit:10,visibilityVersion:0}),En(W)]}):jt===`gallery`?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Je,{onPick:e=>O([e]),onSelectionChange:_n,platform:v,showCheckboxes:J?.showCheckboxes??m().showCheckboxes,view:{...h(),columns:[]}}),En(W)]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(ct,{children:[(0,A.jsx)(j,{disabled:z.length===0,onClick:Xt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:S(`back`),type:`button`,children:(0,A.jsx)(ce,{})}),(0,A.jsx)(j,{disabled:V.length===0,onClick:Zt,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:S(`forward`),type:`button`,children:(0,A.jsx)(ne,{})}),(0,A.jsx)(j,{disabled:!$t,onClick:()=>$t&&Y($t),title:S(`up_one_level`),type:`button`,children:(0,A.jsx)(se,{})}),(0,A.jsx)(Ne,{onNavigate:Y,path:X}),(0,A.jsx)(j,{onClick:e=>Ht({x:e.clientX,y:e.clientY}),title:S(`new_folder_or_file`),type:`button`,children:(0,A.jsx)(e,{})}),(0,A.jsx)(j,{onClick:Cn,title:S(`search`),type:`button`,children:(0,A.jsx)(n,{})}),Se.available&&(0,A.jsx)(j,{onClick:e=>Se.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,A.jsx)(oe,{})})]}),K.open&&(0,A.jsx)(Fe,{current:sn,focusToken:Ft,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Rt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Tn(1),onPrevious:()=>Tn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,A.jsx)(qe,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??m().confirmDelete,enableShortcuts:!0,error:I,find:cn,selectMatchesToken:zt,imageStripHeight:Jt,loading:yt,listing:an,onImageStripHeight:Yt,onOpen:bn,onOpenExternally:yn,onOpenFile:bn,onSelectEntry:vn,onRefresh:()=>Pt(e=>e+1),onSelectionChange:_n,platform:v,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??m().openOnSingleClick,refreshToken:Nt,pendingRename:Ut,pendingRenameToken:Gt,showCheckboxes:J?.showCheckboxes??m().showCheckboxes,showDetails:!1,showImages:un,singleSelect:!s,view:ln}),En(xn)]})})]}),Vt&&(0,A.jsx)(Ke,{creationOnly:!0,directory:X,menu:{x:Vt.x,y:Vt.y,paths:[],background:!0},onClose:()=>Ht(null),onCreateFile:C?e=>void Sn(e):void 0,onCreateFolder:e=>void Sn(null,e),platform:v,shortcuts:Te()})]});return l?Dn:(0,Ze.createPortal)((0,A.jsx)(We,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:Dn}),document.body)}function et(e,t){let n=y(e);return e.endsWith(n)?e+t:e+n+t}function tt(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function nt(e){let t=x(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var rt=s.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:ie}
    ${({$inline:e})=>e?``:f}
`,it=s.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,at=s.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,ot=s.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,st=s.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ct=s.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${ee}
`,j=s.button`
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
`,lt=s.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${ie}
`,ut=s.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,dt=s.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ft=s(Ge)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,pt=s(D)`
    gap: 7px;
`,mt=s(He)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ht=s(Ve)`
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
`,gt=30,_t=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function vt(){let[e,t]=(0,k.useState)(null),n=S();return(0,k.useEffect)(()=>{if(!n||!d.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,d.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,te=window.outerHeight-window.innerHeight,ne={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-te};t(e=>e&&_t(e,ne)?e:ne)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<gt||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function M(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function N({mode:e,save:t=!1,multiple:n,extensions:i,types:a,typeIndex:s=0,initial:ee,initialName:ne=``,defaultExtension:c=``,lastExtension:ie=``}){let f=ae(),oe=te(),se=u(),ce=vt(),[p,le]=(0,k.useState)(null),[fe,m]=(0,k.useState)(void 0),h=l(be(p?.themeMode)),[pe,me]=(0,k.useState)({}),[he,ge]=(0,k.useState)(null),[ve,ye]=(0,k.useState)(null),[v,y]=(0,k.useState)(null),b=(0,k.useRef)(0);(0,k.useEffect)(()=>{d.send({type:`app.ready`})},[]),(0,k.useEffect)(()=>(de(e=>new Promise(t=>{y({id:++b.current,prompt:e,resolve:t})})),()=>de(null)),[]),(0,k.useEffect)(()=>{ue().then(le,()=>void 0),_e().then(e=>m(e.platform),()=>void 0)},[]),(0,k.useEffect)(()=>{C(p?.accentColor,p?.secondaryColor,h)},[p?.accentColor,p?.secondaryColor,h]),(0,k.useEffect)(()=>{_(p?.fonts)},[p?.fonts]),(0,k.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!p?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[p?.backgroundSource]),(0,k.useEffect)(()=>{xe(p?.timeFormat,p?.timeFormatPattern),Se(p?.relativeTime,p?.relativeTimeWindowMinutes)},[p?.timeFormat,p?.timeFormatPattern,p?.relativeTime,p?.relativeTimeWindowMinutes]);let x=p?.defaultView??g(),S={mode:pe.mode??x.mode,iconSize:pe.iconSize??x.iconSize,gridSize:pe.gridSize??x.gridSize,sort:`name`,sortDescending:!1,columns:he??x.columns??[`type`,`size`,`modified`]},Ce=e=>me(t=>({...t,...e}));return(0,A.jsxs)(P,{$rounded:se,children:[(0,A.jsx)(w,{bounds:ce,settings:p,theme:h}),(0,A.jsxs)(F,{children:[(0,A.jsx)(yt,{children:(0,A.jsx)(o,{size:17})}),(0,A.jsx)(bt,{...oe,children:f(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,A.jsx)(O,{defaults:g(),onChange:Ce,onColumns:ge,onShowImages:ye,showImages:ve??x.showImages,view:S}),(0,A.jsx)(I,{children:(0,A.jsx)(xt,{onClick:()=>d.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:f(`cancel`),type:`button`,children:(0,A.jsx)(r,{size:12})})})]}),(0,A.jsx)(L,{children:(0,A.jsx)($e,{extensions:i,types:M(a),typeIndex:s,initial:ee,initialName:ne,defaultExtension:c,lastExtension:ie,inline:!0,mode:e,multiple:n,platform:fe,onCancel:()=>d.send({type:`pick.cancel`}),onSelect:(e,t,n)=>d.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:ve??x.showImages,fileView:S,theme:h})}),v&&(0,A.jsx)(E,{action:v.prompt.action,delaySeconds:v.prompt.delaySeconds,hits:v.prompt.hits,onCancel:()=>{v.resolve(!1),y(null)},onConfirm:()=>{v.resolve(!0),y(null)},permanent:v.prompt.permanent},v.id),(0,A.jsx)(Pe,{}),(0,A.jsx)(T,{}),(0,A.jsx)(re,{})]})}var P=s.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,F=s.header`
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
`,yt=s.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,bt=s.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,I=s.div`
    display: flex;
    flex-shrink: 0;
`,xt=s.button`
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
`,L=s.div`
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
`;export{N as PickerWindow};