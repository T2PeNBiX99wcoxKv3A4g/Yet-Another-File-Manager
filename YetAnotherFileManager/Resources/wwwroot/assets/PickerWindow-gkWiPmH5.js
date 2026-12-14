import{$t as e,D as t,F as n,J as r,St as ee,Tt as te,_ as ne,_n as i,b as re,in as ie,ln as ae,pn as a,r as oe,tn as o,u as s,un as c,ut as se,vn as l,x as ce,xn as u,y as le}from"./panel-AAnf0LTj.js";import{B as ue,F as d,Z as de,f as fe,i as pe,m as me,pt as f,r as he,v as ge,x as _e,y as p}from"./files-B5YW2WAu.js";import{$ as m,G as ve,Lt as h,Q as g,St as _,Tt as ye,U as be,X as xe,Yt as Se,bt as v,gt as Ce,mt as y,r as we,yt as Te,zt as Ee}from"./scrollbars-BR8qbMB9.js";import{R as De,T as Oe,_ as ke,c as Ae,f as b,h as je,l as x,m as Me,o as Ne,p as S,s as Pe,u as Fe,w as Ie}from"./main-BpZgila9.js";import{V as Le}from"./share-B0ArbYho.js";import{h as Re,l as ze,m as Be}from"./operations-DEauG_HD.js";import{a as Ve,s as He}from"./grouping-CC4UXlKC.js";import{l as Ue,s as We}from"./storage-CKM9shyT.js";import{r as Ge,t as Ke}from"./dialog-CwvQEDuv.js";import{t as qe}from"./GalleryView-BCBcd0Z8.js";import{t as Je}from"./OverviewView-D8jes1OE.js";var C=u(l(),1),Ye=Se();function Xe(e,t){let n=new Map(t.map(e=>[h(e.path),e]));return t.every(t=>e.some(e=>h(e.fullPath)===h(t.path)))?e.map(e=>{let t=n.get(h(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var w=c();function T({initial:e=``,mode:ne=`folder`,multiple:i=!1,extensions:ie,types:oe,typeIndex:o=0,inline:s=!1,places:c,fileView:l,showImages:u,save:f=!1,initialName:m=``,defaultExtension:ve=``,lastExtension:g=``,theme:Se,onCancel:v,onSelect:Ce}){let y=ae(),we=je(),Te=Ve(`picker`),b=ne===`file`,x=ie??[],S=oe??[],Ke=ve.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[T,mt]=(0,C.useState)(()=>{if(S.length===0)return x.length===0?`all`:`supported`;let e=e=>e.length===0?-1:S.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=S.length)return o-1;let t=e(Ke);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let ee=e(g.length>0?[g.startsWith(`.`)?g.toLowerCase():`.${g}`.toLowerCase()]:[]);return ee>=0?ee:o>=1&&o<=S.length?o-1:0}),ht=typeof T==`number`?S[T]??null:null,D=typeof T==`number`?ht?.extensions??[]:T===`supported`?x:[],gt=typeof T==`number`?T+1:0,O=(e,t=gt)=>Ce(e,t,D[0]??``),_t=e=>S.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),vt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},yt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:_t(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},bt=e=>{mt(e),V(t=>yt(t,typeof e==`number`?S[e]??null:null))},[k,A]=(0,C.useState)(e),[j,xt]=(0,C.useState)(null),[St,Ct]=(0,C.useState)(!0),[wt,Tt]=(0,C.useState)(null),[M,N]=(0,C.useState)(()=>new Set),[P,Et]=(0,C.useState)(c??[]),[Dt,Ot]=(0,C.useState)([]),[kt,At]=(0,C.useState)([]),[F,I]=(0,C.useState)([]),[L,R]=(0,C.useState)([]),[z,B]=(0,C.useState)(null),[jt,V]=(0,C.useState)(()=>{let e=D[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:_t(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[H,Mt]=(0,C.useState)(null),[U,Nt]=(0,C.useState)(`files`),[Pt,Ft]=(0,C.useState)(0),[W,G]=(0,C.useState)(We),[It,Lt]=(0,C.useState)(0),[Rt,K]=(0,C.useState)(0),[zt,Bt]=(0,C.useState)(0),[q,Vt]=(0,C.useState)(null),[Ht,Ut]=(0,C.useState)(null),[Wt,Gt]=(0,C.useState)(0),[J,Kt]=(0,C.useState)(null),[qt,Jt]=(0,C.useState)(()=>pe().imageStripHeight);(0,C.useEffect)(()=>{ue().then(Kt,()=>Kt(null))},[]),(0,C.useEffect)(()=>{c?Et(c):ge().then(Et,()=>Et([]))},[c]),(0,C.useEffect)(()=>{me().then(Ot,()=>Ot([])),p().then(At,()=>At([]))},[]),(0,C.useEffect)(()=>{let e=!0;return Ct(!0),Tt(null),N(new Set),f||V(b?``:_(k)),fe(k||void 0,!0).then(t=>{e&&(xt(t),A(t.path),f||V(b?``:_(t.path)),Ct(!1))},t=>{e&&(Tt(ye(t)),Ct(!1))}),()=>{e=!1}},[k,Pt,b]),(0,C.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),G(e=>({...e,open:!0})),Lt(e=>e+1);return}if(e.key===`Escape`){W.open?(G(e=>({...e,open:!1,query:``})),K(0)):v();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),G(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Lt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,C.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&h(t)!==h(k)&&(I(e=>[...e,k]),R([]),Nt(`files`),A(t))},Yt=()=>{let e=F.at(-1);e!==void 0&&(I(e=>e.slice(0,-1)),R(e=>[k,...e]),A(e))},Xt=()=>{let e=L[0];e!==void 0&&(R(e=>e.slice(1)),I(e=>[...e,k]),A(e))},Zt=(e,t)=>{if(e===`back`){let e=F[t];if(e===void 0)return;I(F.slice(0,t)),R([...F.slice(t+1),k,...L]),A(e);return}let n=L[t];n!==void 0&&(I([...F,k,...L.slice(0,t)]),R(L.slice(t+1)),A(n))};(0,C.useEffect)(()=>{if(a.available)return De(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let X=j?.path??k,Qt=j?.parent??(k?Ee(k):null),$t=(0,C.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,C.useEffect)(()=>{a.available&&X&&a.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,C.useEffect)(()=>{if(a.available)return()=>a.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,C.useEffect)(()=>{if(!a.available||!X)return;let e=X;return De(`fs.measure`,t=>{typeof t?.path==`string`&&h(t.path)===h(e)&&de(e).then(({sizes:t,counts:n})=>{xt(r=>r&&h(r.path)===h(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,C.useRef)(j);en.current=j;let tn=e=>{let t=en.current?.entries;return!t||!Xe(t,e)?!1:(xt(t=>{let n=t?Xe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,C.useEffect)(()=>{if(a.available&&X)return De(`fs.changed`,e=>{typeof e?.path==`string`&&h(e.path)===h(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||fe(X,!0,!1,0,void 0,void 0,!0).then(e=>{xt(e);let t=new Set(e.entries.map(e=>e.fullPath));N(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(j?.entries??[]).filter(e=>e.isDirectory||b&&(D.length===0||D.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=j?{...j,entries:nn}:null,an=W.open&&W.query.length>0,Z=(0,C.useMemo)(()=>an?nn.filter(e=>Ue(e.name,W)).map(e=>e.fullPath):[],[an,nn,W]);(0,C.useEffect)(()=>{K(0)},[W.query,W.matchCase,W.regex,j?.path]);let on=Z.length===0?-1:Math.min(Rt,Z.length-1),sn=(0,C.useMemo)(()=>({...W,currentPath:on>=0?Z[on]:null}),[W,on,Z]),Q=J?.defaultView??pe(),cn=l??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(u??Q.showImages)&&cn.mode===`list`,un=!b||D.length===0,dn=M.size===1?[...M][0]:null,fn=dn!==null&&(j?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!f&&un&&(fn||M.size===0&&jt.trim().length===0),$=jt.trim(),mn=$.length>0?Qe($)?$:Ze(X,$):null,hn=()=>{if(St||wt)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){Oe(y(`the_file_name_is_not_valid`));return}let t=D[0]??Ke[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Qe(e)?e+n:Ze(X,e+n);ze([r]).then(e=>{if(!e[0]?.exists){O([r]);return}let t=j?.entries.find(e=>h(e.fullPath)===h(r));Mt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>O([r]));return}let e=i?[...M]:[...M].slice(0,1);e.length>0?O(e):mn!==null&&$!==_(X)?O([mn]):un&&X&&Ce([X])},gn=(0,C.useCallback)(e=>{N(new Set(e));let t=e.length===1&&(Ee(e[0])!==X||j?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(f&&t)?V(_(e[0])):f||V(e.length===0&&!b?_(X):``)},[X,b,j,f]),_n=e=>{e.length!==0&&(f?V(_(e[0])):O(e))},vn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):_e(e)},yn=e=>{j?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?V(_(e)):b&&O([e])},bn=e=>V(e),xn=async e=>{let t=q;if(Vt(null),!t||!X)return;let n=e===null?await Re(X):await Be(X,e);n.ok&&n.path!==null&&(G(e=>({...e,open:!1,query:``})),e!==null&&mt(`all`),Ft(e=>e+1),window.setTimeout(()=>{Ut(n.path),Gt(e=>e+1)},120))},Sn=()=>{G(e=>({...e,open:!0})),Lt(e=>e+1)},Cn=!f&&i&&M.size>1,wn=e=>{K(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,w.jsxs)(ot,{children:[(0,w.jsxs)(st,{children:[(0,w.jsx)(ct,{children:y(b||f?`file_name`:`folder_3`)}),(0,w.jsx)(ut,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?y(`count_items_selected`,{count:M.size}):void 0,spellCheck:!1,value:jt}),Cn&&(0,w.jsx)(lt,{children:y(`count_items_selected`,{count:M.size})}),b&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ct,{children:y(`files_of_type`)}),(0,w.jsx)(be,{onChange:e=>bt(e===`all`||e===`supported`?e:Number(e)),options:S.length>0?[...S.map((e,t)=>({value:String(t),label:vt(e)})),{value:`all`,label:`${y(`all_files`)} (*.*)`}]:[...x.length>0?[{value:`supported`,label:`${y(`supported_files`)} (${x.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${y(`all_files`)} (*.*)`}],value:String(T)})]})]}),(0,w.jsxs)(dt,{children:[(0,w.jsx)(ft,{onClick:v,type:`button`,children:y(`cancel`)}),(0,w.jsxs)(pt,{disabled:St||wt!==null||(f?$.length===0:M.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,w.jsx)(t,{size:12}),f?y(`save_as`):Cn?y(`select_count_files`,{count:M.size}):y(pn?`select_this_folder`:`select_this_file`)]})]}),H!==null&&(0,w.jsx)(Fe,{conflicts:[{source:H.path,destination:H.path,name:_(H.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:H.size,targetModified:H.modified,targetCreated:H.created,samePath:!1,suggestedName:$e(H.path)}],defaultAction:J?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=H.path;Mt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ze(X,e);ze([t]).then(e=>{if(!e[0]?.exists){O([t]);return}let n=j?.entries.find(e=>h(e.fullPath)===h(t));Mt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>O([t]))}else O([t])}},remember:J?.conflictRememberChoice??d().conflictRememberChoice,subtitle:y(`an_entry_with_that_name_already_exists`),title:y(`overwrite`)}),z&&(0,w.jsx)(He,{items:z.direction===`back`?[...F].reverse().map((e,t)=>({label:we(e),icon:(0,w.jsx)(Me,{location:e}),tooltip:e,onSelect:()=>{B(null),Zt(`back`,F.length-1-t)}})):L.map((e,t)=>({label:we(e),icon:(0,w.jsx)(Me,{location:e}),tooltip:e,onSelect:()=>{B(null),Zt(`forward`,t)}})),onClose:()=>B(null),x:z.x,y:z.y})]}),En=(0,w.jsxs)(et,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,w.jsxs)(tt,{children:[(0,w.jsxs)(nt,{children:[(0,w.jsx)(r,{size:16}),y(f?`save_as`:b?`choose_a_file`:`choose_a_folder`)]}),(0,w.jsx)(xe,{onClick:v,title:y(`cancel`),type:`button`,children:(0,w.jsx)(n,{size:12})})]}),(0,w.jsxs)(rt,{children:[(0,w.jsx)(Ne,{activeKind:U===`overview`?`home`:U===`gallery`?`gallery`:`files`,currentPath:X,drives:Dt,hiddenPanels:[`share`],hiddenViews:b?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:P.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(N(new Set),V(b?``:_(X)),Nt(`overview`)):e===`gallery`&&b&&(N(new Set),V(``),Nt(`gallery`))},places:P,recent:kt,recentLimit:10}),(0,w.jsx)(it,{children:U===`overview`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Je,{drives:Dt,theme:Se,historyVersion:0,homePath:P.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:b?e=>O([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:P,readOnly:!0,recent:kt,recentLimit:10,visibilityVersion:0}),Tn(V)]}):U===`gallery`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(qe,{onPick:e=>O([e]),onSelectionChange:gn,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,view:{...he(),columns:[]}}),Tn(V)]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(at,{children:[(0,w.jsx)(E,{disabled:F.length===0,onClick:Yt,onContextMenu:e=>{if(F.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`back`})},title:y(`back`),type:`button`,children:(0,w.jsx)(le,{})}),(0,w.jsx)(E,{disabled:L.length===0,onClick:Xt,onContextMenu:e=>{if(L.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`forward`})},title:y(`forward`),type:`button`,children:(0,w.jsx)(re,{})}),(0,w.jsx)(E,{disabled:!Qt,onClick:()=>Qt&&Y(Qt),title:y(`up_one_level`),type:`button`,children:(0,w.jsx)(ce,{})}),(0,w.jsx)(Pe,{onNavigate:Y,path:X}),(0,w.jsx)(E,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:y(`new_folder_or_file`),type:`button`,children:(0,w.jsx)(ee,{})}),(0,w.jsx)(E,{onClick:Sn,title:y(`search`),type:`button`,children:(0,w.jsx)(te,{})}),Te.available&&(0,w.jsx)(E,{onClick:e=>Te.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,w.jsx)(se,{})})]}),W.open&&(0,w.jsx)(Ae,{current:on,focusToken:It,matchCase:W.matchCase,mode:W.mode,onClose:()=>{G(e=>({...e,open:!1,query:``})),K(0)},onMatchCase:()=>G(e=>({...e,matchCase:!e.matchCase})),onMode:()=>G(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>G(t=>({...t,query:e})),onRegex:()=>G(e=>({...e,regex:!e.regex})),query:W.query,regex:W.regex,total:Z.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,w.jsx)(ke,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:wt,find:sn,selectMatchesToken:zt,imageStripHeight:qt,loading:St,listing:rn,onImageStripHeight:Jt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>Ft(e=>e+1),onSelectionChange:gn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??d().openOnSingleClick,refreshToken:Pt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:J?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!i,view:cn}),Tn(bn)]})})]}),q&&(0,w.jsx)(Ie,{creationOnly:!0,directory:X,menu:{x:q.x,y:q.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:b?e=>void xn(e):void 0,onCreateFolder:()=>void xn(null),shortcuts:Le()})]});return s?En:(0,Ye.createPortal)((0,w.jsx)(Ge,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&v()},children:En}),document.body)}function Ze(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Qe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function $e(e){let t=_(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var et=i.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:oe}
    ${({$inline:e})=>e?``:s}
`,tt=i.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,nt=i.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,rt=i.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,it=i.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,at=i.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,E=i.button`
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
`,ot=i.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,st=i.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,ct=i.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,lt=i.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,ut=i(ve)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,dt=i(Ke)`
    gap: 7px;
`,ft=i(g)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,pt=i(m)`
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
`;function mt(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ht({mode:t,save:r=!1,multiple:ee,extensions:te,types:i,typeIndex:re=0,initial:oe,initialName:s=``,defaultExtension:c=``,lastExtension:se=``}){let l=ae(),ce=ie(),[u,le]=(0,C.useState)(null),d=e(Ce(u?.themeMode)),[de,fe]=(0,C.useState)({}),[me,he]=(0,C.useState)(null),[ge,_e]=(0,C.useState)(null),[p,m]=(0,C.useState)(null),ve=(0,C.useRef)(0);(0,C.useEffect)(()=>{a.send({type:`app.ready`})},[]),(0,C.useEffect)(()=>(f(e=>new Promise(t=>{m({id:++ve.current,prompt:e,resolve:t})})),()=>f(null)),[]),(0,C.useEffect)(()=>{ue().then(le,()=>void 0)},[]),(0,C.useEffect)(()=>{y(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,C.useEffect)(()=>{v(u?.timeFormat,u?.timeFormatPattern),Te(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let h=u?.defaultView??pe(),g={mode:de.mode??h.mode,iconSize:de.iconSize??h.iconSize,gridSize:de.gridSize??h.gridSize,sort:`name`,sortDescending:!1,columns:me??h.columns??[`type`,`size`,`modified`]},_=e=>fe(t=>({...t,...e}));return(0,w.jsxs)(D,{children:[(0,w.jsxs)(gt,{children:[(0,w.jsx)(O,{children:(0,w.jsx)(ne,{size:17})}),(0,w.jsx)(_t,{...ce,children:l(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,w.jsx)(we,{defaults:pe(),onChange:_,onColumns:he,onShowImages:_e,showImages:ge??h.showImages,view:g}),(0,w.jsx)(vt,{children:(0,w.jsx)(yt,{onClick:()=>a.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:l(`cancel`),type:`button`,children:(0,w.jsx)(n,{size:12})})})]}),(0,w.jsx)(bt,{children:(0,w.jsx)(T,{extensions:te,types:mt(i),typeIndex:re,initial:oe,initialName:s,defaultExtension:c,lastExtension:se,inline:!0,mode:t,multiple:ee,onCancel:()=>a.send({type:`pick.cancel`}),onSelect:(e,t,n)=>a.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:ge??h.showImages,fileView:g,theme:d})}),p&&(0,w.jsx)(S,{action:p.prompt.action,delaySeconds:p.prompt.delaySeconds,hits:p.prompt.hits,onCancel:()=>{p.resolve(!1),m(null)},onConfirm:()=>{p.resolve(!0),m(null)},permanent:p.prompt.permanent},p.id),(0,w.jsx)(b,{}),(0,w.jsx)(x,{}),(0,w.jsx)(o,{})]})}var D=i.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,gt=i.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,O=i.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,_t=i.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vt=i.div`
    display: flex;
    flex-shrink: 0;
`,yt=i.button`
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
`,bt=i.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ht as PickerWindow};