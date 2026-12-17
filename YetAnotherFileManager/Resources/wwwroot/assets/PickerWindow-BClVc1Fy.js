import{$t as e,D as t,F as n,J as r,St as i,Tt as a,_ as o,a as s,b as ee,gn as c,in as te,ln as ne,pn as l,r as u,rn as d,tn as re,u as ie,un as ae,ut as oe,vn as f,x as se,xn as p,y as m}from"./panel-C2XFgkgh.js";import{R as h,U as ce,_t as le,b as ue,et as de,h as g,i as fe,p as _,r as pe,w as me,x as he}from"./files-DskbA7FK.js";import{a as v,c as ge}from"./main-aQEPiBG7.js";import{H as y,N as _e,a as ve,g as b,j as x,l as ye,m as S,p as be,r as xe,u as C,y as Se}from"./theme-BHXT74bW.js";import{V as Ce}from"./share-BXSVk5kR.js";import{b as we,i as Te,m as Ee,y as De}from"./dialogs-BBTk_kGw.js";import{a as Oe,c as w,d as ke,i as T,l as Ae,n as je,o as E,r as Me,s as Ne,t as Pe}from"./Sidebar-CvRdtg1I.js";import{a as Fe,s as Ie}from"./grouping-CmU8J0sQ.js";import{l as Le,s as Re}from"./storage-DLJNkAnr.js";import{i as D,r as ze,t as Be}from"./buttons-CjnqyUoR.js";import{r as Ve,t as He}from"./dialog-C_FtLOEk.js";import{n as O}from"./inputs-D-E-QWJJ.js";import{r as Ue}from"./PathIcon-Bk06l3cB.js";import{t as We}from"./FileList-CVuEdnad.js";import{t as Ge}from"./GalleryView-DmZDMyws.js";import{t as Ke}from"./OverviewView-DVaYTFdg.js";import{s as qe}from"./viewColumns-CM2D2hnb.js";import{t as Je}from"./ViewMenu-N4tq3tyx.js";var k=p(f(),1),Ye=y();function Xe(e,t){let n=new Map(t.map(e=>[x(e.path),e]));return t.every(t=>e.some(e=>x(e.fullPath)===x(t.path)))?e.map(e=>{let t=n.get(x(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var A=ae();function j({initial:e=``,mode:o=`folder`,multiple:s=!1,extensions:c,types:te,typeIndex:u=0,inline:d=!1,places:re,fileView:ie,showImages:ae,save:f=!1,initialName:p=``,defaultExtension:le=``,lastExtension:v=``,theme:ge,platform:y,onCancel:ve,onSelect:ye}){let S=ne(),be=ke(),xe=Fe(`picker`),w=o===`file`,T=c??[],E=te??[],Ne=le.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,ze]=(0,k.useState)(()=>{if(E.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(u>=2&&u<=E.length)return u-1;let t=e(Ne);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(v.length>0?[v.startsWith(`.`)?v.toLowerCase():`.${v}`.toLowerCase()]:[]);return i>=0?i:u>=1&&u<=E.length?u-1:0}),He=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?He?.extensions??[]:D===`supported`?T:[],Je=typeof D==`number`?D+1:0,j=(e,t=Je)=>ye(e,t,O[0]??``),pt=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),mt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},ht=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:pt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},gt=e=>{ze(e),W(t=>ht(t,typeof e==`number`?E[e]??null:null))},[N,P]=(0,k.useState)(e),[F,I]=(0,k.useState)(null),[_t,vt]=(0,k.useState)(!0),[yt,bt]=(0,k.useState)(null),[L,R]=(0,k.useState)(()=>new Set),[xt,St]=(0,k.useState)(re??[]),[Ct,wt]=(0,k.useState)([]),[Tt,Et]=(0,k.useState)([]),[z,B]=(0,k.useState)([]),[V,H]=(0,k.useState)([]),[Dt,U]=(0,k.useState)(null),[Ot,W]=(0,k.useState)(()=>{let e=O[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:pt(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[G,kt]=(0,k.useState)(null),[At,jt]=(0,k.useState)(`files`),[Mt,Nt]=(0,k.useState)(0),[K,q]=(0,k.useState)(Re),[Pt,Ft]=(0,k.useState)(0),[It,Lt]=(0,k.useState)(0),[Rt,zt]=(0,k.useState)(0),[Bt,Vt]=(0,k.useState)(null),[Ht,Ut]=(0,k.useState)(null),[Wt,Gt]=(0,k.useState)(0),[J,Kt]=(0,k.useState)(null),[qt,Jt]=(0,k.useState)(()=>fe().imageStripHeight);(0,k.useEffect)(()=>{ce().then(Kt,()=>Kt(null))},[]),(0,k.useEffect)(()=>{re?St(re):ue().then(St,()=>St([]))},[re]),(0,k.useEffect)(()=>{g().then(wt,()=>wt([])),he().then(Et,()=>Et([]))},[]),(0,k.useEffect)(()=>{let e=!0;return vt(!0),bt(null),R(new Set),f||W(w?``:b(N)),_(N||void 0,!0).then(t=>{e&&(I(t),P(t.path),f||W(w?``:b(t.path)),vt(!1))},t=>{e&&(bt(Se(t)),vt(!1))}),()=>{e=!1}},[N,Mt,w]),(0,k.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),q(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){K.open?(q(e=>({...e,open:!1,query:``})),Lt(0)):ve();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),q(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,k.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&x(t)!==x(N)&&(B(e=>[...e,N]),H([]),jt(`files`),P(t))},Yt=()=>{let e=z.at(-1);e!==void 0&&(B(e=>e.slice(0,-1)),H(e=>[N,...e]),P(e))},Xt=()=>{let e=V[0];e!==void 0&&(H(e=>e.slice(1)),B(e=>[...e,N]),P(e))},Zt=(e,t)=>{if(e===`back`){let e=z[t];if(e===void 0)return;B(z.slice(0,t)),H([...z.slice(t+1),N,...V]),P(e);return}let n=V[t];n!==void 0&&(B([...z,N,...V.slice(0,t)]),H(V.slice(t+1)),P(n))};(0,k.useEffect)(()=>{if(l.available)return C(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=F?.path??N,Qt=F?.parent??(N?_e(N):null),$t=(0,k.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,k.useEffect)(()=>{l.available&&X&&l.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,k.useEffect)(()=>{if(l.available)return()=>l.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,k.useEffect)(()=>{if(!l.available||!X)return;let e=X;return C(`fs.measure`,t=>{typeof t?.path==`string`&&x(t.path)===x(e)&&de(e).then(({sizes:t,counts:n})=>{I(r=>r&&x(r.path)===x(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,k.useRef)(F);en.current=F;let tn=e=>{let t=en.current?.entries;return!t||!Xe(t,e)?!1:(I(t=>{let n=t?Xe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,k.useEffect)(()=>{if(l.available&&X)return C(`fs.changed`,e=>{typeof e?.path==`string`&&x(e.path)===x(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||_(X,!0,!1,0,void 0,void 0,!0).then(e=>{I(e);let t=new Set(e.entries.map(e=>e.fullPath));R(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(F?.entries??[]).filter(e=>e.isDirectory||w&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=F?{...F,entries:nn}:null,an=K.open&&K.query.length>0,Z=(0,k.useMemo)(()=>an?nn.filter(e=>Le(e.name,K)).map(e=>e.fullPath):[],[an,nn,K]);(0,k.useEffect)(()=>{Lt(0)},[K.query,K.matchCase,K.regex,F?.path]);let on=Z.length===0?-1:Math.min(It,Z.length-1),sn=(0,k.useMemo)(()=>({...K,currentPath:on>=0?Z[on]:null}),[K,on,Z]),Q=J?.defaultView??fe(),cn=ie??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(ae??Q.showImages)&&cn.mode===`list`,un=!w||O.length===0,dn=L.size===1?[...L][0]:null,fn=dn!==null&&(F?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!f&&un&&(fn||L.size===0&&Ot.trim().length===0),$=Ot.trim(),mn=$.length>0?Qe($)?$:Ze(X,$):null,hn=()=>{if(_t||yt)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Te(S(`the_file_name_is_not_valid`));return}let t=O[0]??Ne[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Qe(e)?e+n:Ze(X,e+n);Ee([r]).then(e=>{if(!e[0]?.exists){j([r]);return}let t=F?.entries.find(e=>x(e.fullPath)===x(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>j([r]));return}let e=s?[...L]:[...L].slice(0,1);e.length>0?j(e):mn!==null&&$!==b(X)?j([mn]):un&&X&&ye([X])},gn=(0,k.useCallback)(e=>{R(new Set(e));let t=e.length===1&&(_e(e[0])!==X||F?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&s&&e.length>1?W(e.map(e=>`"${b(e)}"`).join(`, `)):e.length===1&&!(f&&t)?W(b(e[0])):f||W(e.length===0&&!w?b(X):``)},[X,w,F,s,f]),_n=e=>{e.length!==0&&(f?W(b(e[0])):j(e))},vn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):me(e)},yn=e=>{F?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?W(b(e)):w&&j([e])},bn=e=>W(e),xn=async(e,t=!1)=>{let n=Bt;if(Vt(null),!n||!X)return;let r=e===null?await we(X,t):await De(X,e);r.ok&&r.path!==null&&(q(e=>({...e,open:!1,query:``})),e!==null&&ze(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(r.path),Gt(e=>e+1)},120))},Sn=()=>{q(e=>({...e,open:!0})),Ft(e=>e+1)},Cn=!f&&s&&L.size>1,wn=e=>{Lt(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,A.jsxs)(ot,{children:[(0,A.jsxs)(st,{children:[(0,A.jsx)(ct,{children:S(w||f?`file_name`:`folder_3`)}),(0,A.jsx)(lt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?S(`count_items_selected`,{count:L.size}):void 0,readOnly:Cn,spellCheck:!1,value:Ot}),w&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(ct,{children:S(`files_of_type`)}),(0,A.jsx)(qe,{onChange:e=>gt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:mt(e)})),{value:`all`,label:`${S(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${S(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${S(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,A.jsxs)(ut,{children:[(0,A.jsx)(dt,{onClick:ve,type:`button`,children:S(`cancel`)}),(0,A.jsxs)(ft,{disabled:_t||yt!==null||(f?$.length===0:L.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,A.jsx)(t,{size:12}),f?S(`save_as`):Cn?S(`select_count_files`,{count:L.size}):S(pn?`select_this_folder`:`select_this_file`)]})]}),G!==null&&(0,A.jsx)(Oe,{conflicts:[{source:G.path,destination:G.path,name:b(G.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:G.size,targetModified:G.modified,targetCreated:G.created,samePath:!1,suggestedName:$e(G.path)}],defaultAction:J?.conflictDefaultAction??h().conflictDefaultAction,move:!1,onResolve:e=>{let t=G.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ze(X,e);Ee([t]).then(e=>{if(!e[0]?.exists){j([t]);return}let n=F?.entries.find(e=>x(e.fullPath)===x(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>j([t]))}else j([t])}},remember:J?.conflictRememberChoice??h().conflictRememberChoice,subtitle:S(`an_entry_with_that_name_already_exists`),title:S(`overwrite`)}),Dt&&(0,A.jsx)(Ie,{items:Dt.direction===`back`?[...z].reverse().map((e,t)=>({label:be(e),icon:(0,A.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`back`,z.length-1-t)}})):V.map((e,t)=>({label:be(e),icon:(0,A.jsx)(Ae,{location:e}),tooltip:e,onSelect:()=>{U(null),Zt(`forward`,t)}})),onClose:()=>U(null),x:Dt.x,y:Dt.y})]}),En=(0,A.jsxs)(et,{$inline:d,role:`dialog`,"aria-modal":!d,children:[!d&&(0,A.jsxs)(tt,{children:[(0,A.jsxs)(nt,{children:[(0,A.jsx)(r,{size:16}),S(f?`save_as`:w?`choose_a_file`:`choose_a_folder`)]}),(0,A.jsx)(Be,{onClick:ve,title:S(`cancel`),type:`button`,children:(0,A.jsx)(n,{size:12})})]}),(0,A.jsxs)(rt,{children:[(0,A.jsx)(Pe,{activeKind:At===`overview`?`home`:At===`gallery`?`gallery`:`files`,currentPath:X,drives:Ct,hiddenPanels:[`share`],hiddenViews:w?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:xt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(R(new Set),W(w?``:b(X)),jt(`overview`)):e===`gallery`&&w&&(R(new Set),W(``),jt(`gallery`))},places:xt,recent:Tt,recentLimit:10}),(0,A.jsx)(it,{children:At===`overview`?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ke,{drives:Ct,theme:ge,historyVersion:0,homePath:xt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:w?e=>j([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:xt,platform:y,readOnly:!0,recent:Tt,recentLimit:10,visibilityVersion:0}),Tn(W)]}):At===`gallery`?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ge,{onPick:e=>j([e]),onSelectionChange:gn,platform:y,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,view:{...pe(),columns:[]}}),Tn(W)]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(at,{children:[(0,A.jsx)(M,{disabled:z.length===0,onClick:Yt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`back`})},title:S(`back`),type:`button`,children:(0,A.jsx)(m,{})}),(0,A.jsx)(M,{disabled:V.length===0,onClick:Xt,onContextMenu:e=>{if(V.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();U({x:t.left,y:t.bottom+4,direction:`forward`})},title:S(`forward`),type:`button`,children:(0,A.jsx)(ee,{})}),(0,A.jsx)(M,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:S(`up_one_level`),type:`button`,children:(0,A.jsx)(se,{})}),(0,A.jsx)(je,{onNavigate:Y,path:X}),(0,A.jsx)(M,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:S(`new_folder_or_file`),type:`button`,children:(0,A.jsx)(i,{})}),(0,A.jsx)(M,{onClick:Sn,title:S(`search`),type:`button`,children:(0,A.jsx)(a,{})}),xe.available&&(0,A.jsx)(M,{onClick:e=>xe.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,A.jsx)(oe,{})})]}),K.open&&(0,A.jsx)(Me,{current:on,focusToken:Pt,matchCase:K.matchCase,mode:K.mode,onClose:()=>{q(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>q(e=>({...e,matchCase:!e.matchCase})),onMode:()=>q(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>q(t=>({...t,query:e})),onRegex:()=>q(e=>({...e,regex:!e.regex})),query:K.query,regex:K.regex,total:Z.length,onSelectMatches:()=>zt(e=>e+1)}),(0,A.jsx)(We,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??h().confirmDelete,enableShortcuts:!0,error:yt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:_t,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Nt(e=>e+1),onSelectionChange:gn,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??h().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??h().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!s,view:cn}),Tn(bn)]})})]}),Bt&&(0,A.jsx)(Ue,{creationOnly:!0,directory:X,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:w?e=>void xn(e):void 0,onCreateFolder:e=>void xn(null,e),platform:y,shortcuts:Ce()})]});return d?En:(0,Ye.createPortal)((0,A.jsx)(Ve,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&ve()},children:En}),document.body)}function Ze(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Qe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function $e(e){let t=b(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var et=c.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:u}
    ${({$inline:e})=>e?``:ie}
`,tt=c.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,nt=c.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,rt=c.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,it=c.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,at=c.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${s}
`,M=c.button`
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
`,ot=c.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${u}
`,st=c.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ct=c.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,lt=c(O)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ut=c(He)`
    gap: 7px;
`,dt=c(ze)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,ft=c(D)`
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
`,pt=30,mt=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function ht(){let[e,t]=(0,k.useState)(null),n=ye();return(0,k.useEffect)(()=>{if(!n||!l.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,l.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,c=window.outerHeight-window.innerHeight,te={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-c};t(e=>e&&mt(e,te)?e:te)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<pt||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function gt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function N({mode:t,save:r=!1,multiple:i,extensions:a,types:s,typeIndex:ee=0,initial:c,initialName:u=``,defaultExtension:ie=``,lastExtension:ae=``}){let oe=ne(),f=te(),se=d(),p=ht(),[m,h]=(0,k.useState)(null),[ue,de]=(0,k.useState)(void 0),g=e(ve(m?.themeMode)),[_,pe]=(0,k.useState)({}),[me,he]=(0,k.useState)(null),[y,_e]=(0,k.useState)(null),[b,x]=(0,k.useState)(null),ye=(0,k.useRef)(0);(0,k.useEffect)(()=>{l.send({type:`app.ready`})},[]),(0,k.useEffect)(()=>(le(e=>new Promise(t=>{x({id:++ye.current,prompt:e,resolve:t})})),()=>le(null)),[]),(0,k.useEffect)(()=>{ce().then(h,()=>void 0),ge().then(e=>de(e.platform),()=>void 0)},[]),(0,k.useEffect)(()=>{xe(m?.accentColor,m?.secondaryColor,g)},[m?.accentColor,m?.secondaryColor,g]),(0,k.useEffect)(()=>{v(m?.fonts)},[m?.fonts]),(0,k.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!m?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[m?.backgroundSource]),(0,k.useEffect)(()=>{S(m?.timeFormat,m?.timeFormatPattern),be(m?.relativeTime,m?.relativeTimeWindowMinutes)},[m?.timeFormat,m?.timeFormatPattern,m?.relativeTime,m?.relativeTimeWindowMinutes]);let C=m?.defaultView??fe(),Se={mode:_.mode??C.mode,iconSize:_.iconSize??C.iconSize,gridSize:_.gridSize??C.gridSize,sort:`name`,sortDescending:!1,columns:me??C.columns??[`type`,`size`,`modified`]},Ce=e=>pe(t=>({...t,...e}));return(0,A.jsxs)(P,{$rounded:se,children:[(0,A.jsx)(w,{bounds:p,settings:m,theme:g}),(0,A.jsxs)(F,{children:[(0,A.jsx)(I,{children:(0,A.jsx)(o,{size:17})}),(0,A.jsx)(_t,{...f,children:oe(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,A.jsx)(Je,{defaults:fe(),onChange:Ce,onColumns:he,onShowImages:_e,showImages:y??C.showImages,view:Se}),(0,A.jsx)(vt,{children:(0,A.jsx)(yt,{onClick:()=>l.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:oe(`cancel`),type:`button`,children:(0,A.jsx)(n,{size:12})})})]}),(0,A.jsx)(bt,{children:(0,A.jsx)(j,{extensions:a,types:gt(s),typeIndex:ee,initial:c,initialName:u,defaultExtension:ie,lastExtension:ae,inline:!0,mode:t,multiple:i,platform:ue,onCancel:()=>l.send({type:`pick.cancel`}),onSelect:(e,t,n)=>l.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:y??C.showImages,fileView:Se,theme:g})}),b&&(0,A.jsx)(Ne,{action:b.prompt.action,delaySeconds:b.prompt.delaySeconds,hits:b.prompt.hits,onCancel:()=>{b.resolve(!1),x(null)},onConfirm:()=>{b.resolve(!0),x(null)},permanent:b.prompt.permanent},b.id),(0,A.jsx)(E,{}),(0,A.jsx)(T,{}),(0,A.jsx)(re,{})]})}var P=c.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,F=c.header`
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
`,I=c.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,_t=c.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vt=c.div`
    display: flex;
    flex-shrink: 0;
`,yt=c.button`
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
`,bt=c.div`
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