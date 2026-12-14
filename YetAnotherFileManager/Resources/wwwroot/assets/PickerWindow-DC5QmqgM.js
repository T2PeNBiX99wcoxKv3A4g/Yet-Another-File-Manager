import{$t as e,D as t,F as n,J as r,St as i,Tt as ee,_ as te,_n as a,b as ne,in as re,ln as ie,pn as o,r as ae,tn as s,u as c,un as l,ut as oe,vn as se,x as ce,xn as u,y as le}from"./panel-AAnf0LTj.js";import{$ as ue,C as de,H as fe,L as d,b as pe,h as me,ht as f,i as p,p as he,r as ge,x as m}from"./files-DizYYMiy.js";import{$ as h,G as _e,Lt as g,Q as _,St as v,Tt as ve,U as ye,X as be,Yt as xe,bt as y,gt as Se,mt as b,r as Ce,yt as we,zt as Te}from"./scrollbars-BR8qbMB9.js";import{R as Ee,T as De,_ as Oe,c as ke,f as x,h as Ae,l as S,m as je,o as Me,p as C,s as Ne,u as Pe,w as Fe}from"./main-D9FvXU2F.js";import{V as Ie}from"./share-CzZtwK5A.js";import{h as Le,l as Re,m as ze}from"./operations-DGFLaNLO.js";import{a as Be,s as Ve}from"./grouping-CC4UXlKC.js";import{l as He,s as Ue}from"./storage-CKM9shyT.js";import{r as We,t as Ge}from"./dialog-CwvQEDuv.js";import{t as Ke}from"./GalleryView-D-tOpvga.js";import{t as qe}from"./OverviewView-DmsCT7oD.js";var w=u(se(),1),Je=xe();function Ye(e,t){let n=new Map(t.map(e=>[g(e.path),e]));return t.every(t=>e.some(e=>g(e.fullPath)===g(t.path)))?e.map(e=>{let t=n.get(g(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var T=l();function E({initial:e=``,mode:te=`folder`,multiple:a=!1,extensions:re,types:ae,typeIndex:s=0,inline:c=!1,places:l,fileView:se,showImages:u,save:f=!1,initialName:h=``,defaultExtension:_e=``,lastExtension:_=``,theme:xe,onCancel:y,onSelect:Se}){let b=ie(),Ce=Ae(),we=Be(`picker`),x=te===`file`,S=re??[],C=ae??[],Ge=_e.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[E,ft]=(0,w.useState)(()=>{if(C.length===0)return S.length===0?`all`:`supported`;let e=e=>e.length===0?-1:C.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(s>=2&&s<=C.length)return s-1;let t=e(Ge);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:s>=1&&s<=C.length?s-1:0}),pt=typeof E==`number`?C[E]??null:null,O=typeof E==`number`?pt?.extensions??[]:E===`supported`?S:[],mt=typeof E==`number`?E+1:0,k=(e,t=mt)=>Se(e,t,O[0]??``),ht=e=>C.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),gt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},_t=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:ht(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},vt=e=>{ft(e),V(t=>_t(t,typeof e==`number`?C[e]??null:null))},[A,j]=(0,w.useState)(e),[M,yt]=(0,w.useState)(null),[bt,xt]=(0,w.useState)(!0),[St,Ct]=(0,w.useState)(null),[N,P]=(0,w.useState)(()=>new Set),[F,wt]=(0,w.useState)(l??[]),[Tt,Et]=(0,w.useState)([]),[Dt,Ot]=(0,w.useState)([]),[I,L]=(0,w.useState)([]),[R,z]=(0,w.useState)([]),[kt,B]=(0,w.useState)(null),[At,V]=(0,w.useState)(()=>{let e=O[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:ht(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[H,jt]=(0,w.useState)(null),[Mt,Nt]=(0,w.useState)(`files`),[Pt,Ft]=(0,w.useState)(0),[U,W]=(0,w.useState)(Ue),[It,Lt]=(0,w.useState)(0),[Rt,G]=(0,w.useState)(0),[zt,Bt]=(0,w.useState)(0),[K,Vt]=(0,w.useState)(null),[Ht,Ut]=(0,w.useState)(null),[Wt,Gt]=(0,w.useState)(0),[q,Kt]=(0,w.useState)(null),[qt,Jt]=(0,w.useState)(()=>p().imageStripHeight);(0,w.useEffect)(()=>{fe().then(Kt,()=>Kt(null))},[]),(0,w.useEffect)(()=>{l?wt(l):pe().then(wt,()=>wt([]))},[l]),(0,w.useEffect)(()=>{me().then(Et,()=>Et([])),m().then(Ot,()=>Ot([]))},[]),(0,w.useEffect)(()=>{let e=!0;return xt(!0),Ct(null),P(new Set),f||V(x?``:v(A)),he(A||void 0,!0).then(t=>{e&&(yt(t),j(t.path),f||V(x?``:v(t.path)),xt(!1))},t=>{e&&(Ct(ve(t)),xt(!1))}),()=>{e=!1}},[A,Pt,x]),(0,w.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),W(e=>({...e,open:!0})),Lt(e=>e+1);return}if(e.key===`Escape`){U.open?(W(e=>({...e,open:!1,query:``})),G(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),W(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Lt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||mn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,w.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let J=e=>{let t=e.trim();t.length!==0&&g(t)!==g(A)&&(L(e=>[...e,A]),z([]),Nt(`files`),j(t))},Yt=()=>{let e=I.at(-1);e!==void 0&&(L(e=>e.slice(0,-1)),z(e=>[A,...e]),j(e))},Xt=()=>{let e=R[0];e!==void 0&&(z(e=>e.slice(1)),L(e=>[...e,A]),j(e))},Zt=(e,t)=>{if(e===`back`){let e=I[t];if(e===void 0)return;L(I.slice(0,t)),z([...I.slice(t+1),A,...R]),j(e);return}let n=R[t];n!==void 0&&(L([...I,A,...R.slice(0,t)]),z(R.slice(t+1)),j(n))};(0,w.useEffect)(()=>{if(o.available)return Ee(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let Y=M?.path??A,Qt=M?.parent??(A?Te(A):null),$t=(0,w.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,w.useEffect)(()=>{o.available&&Y&&o.send({type:`fs.watch`,payload:{paths:[Y],owner:$t}})},[Y,$t]),(0,w.useEffect)(()=>{if(o.available)return()=>o.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,w.useEffect)(()=>{if(!o.available||!Y)return;let e=Y;return Ee(`fs.measure`,t=>{typeof t?.path==`string`&&g(t.path)===g(e)&&ue(e).then(({sizes:t,counts:n})=>{yt(r=>r&&g(r.path)===g(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[Y]);let en=(0,w.useRef)(M);en.current=M;let tn=e=>{let t=en.current?.entries;return!t||!Ye(t,e)?!1:(yt(t=>{let n=t?Ye(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,w.useEffect)(()=>{if(o.available&&Y)return Ee(`fs.changed`,e=>{typeof e?.path==`string`&&g(e.path)===g(Y)&&(e.entries&&e.entries.length>0&&tn(e.entries)||he(Y,!0,!1,0,void 0,void 0,!0).then(e=>{yt(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[Y]);let nn=(M?.entries??[]).filter(e=>e.isDirectory||x&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=M?{...M,entries:nn}:null,an=U.open&&U.query.length>0,X=(0,w.useMemo)(()=>an?nn.filter(e=>He(e.name,U)).map(e=>e.fullPath):[],[an,nn,U]);(0,w.useEffect)(()=>{G(0)},[U.query,U.matchCase,U.regex,M?.path]);let Z=X.length===0?-1:Math.min(Rt,X.length-1),on=(0,w.useMemo)(()=>({...U,currentPath:Z>=0?X[Z]:null}),[U,Z,X]),Q=q?.defaultView??p(),sn=se??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},cn=(u??Q.showImages)&&sn.mode===`list`,ln=!x||O.length===0,un=N.size===1?[...N][0]:null,dn=un!==null&&(M?.entries.find(e=>e.fullPath===un)?.isDirectory??!1),fn=!f&&ln&&(dn||N.size===0&&At.trim().length===0),$=At.trim(),pn=$.length>0?Ze($)?$:Xe(Y,$):null,mn=()=>{if(bt||St)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){De(b(`the_file_name_is_not_valid`));return}let t=O[0]??Ge[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Ze(e)?e+n:Xe(Y,e+n);Re([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=M?.entries.find(e=>g(e.fullPath)===g(r));jt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=a?[...N]:[...N].slice(0,1);e.length>0?k(e):pn!==null&&$!==v(Y)?k([pn]):ln&&Y&&Se([Y])},hn=(0,w.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(Te(e[0])!==Y||M?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!f&&a&&e.length>1?V(e.map(e=>`"${v(e)}"`).join(`, `)):e.length===1&&!(f&&t)?V(v(e[0])):f||V(e.length===0&&!x?v(Y):``)},[Y,x,M,a,f]),gn=e=>{e.length!==0&&(f?V(v(e[0])):k(e))},_n=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):de(e)},vn=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):f?V(v(e)):x&&k([e])},yn=e=>V(e),bn=async e=>{let t=K;if(Vt(null),!t||!Y)return;let n=e===null?await Le(Y):await ze(Y,e);n.ok&&n.path!==null&&(W(e=>({...e,open:!1,query:``})),e!==null&&ft(`all`),Ft(e=>e+1),window.setTimeout(()=>{Ut(n.path),Gt(e=>e+1)},120))},xn=()=>{W(e=>({...e,open:!0})),Lt(e=>e+1)},Sn=!f&&a&&N.size>1,Cn=e=>{G(t=>X.length===0?0:(t+e+X.length)%X.length)},wn=e=>(0,T.jsxs)(at,{children:[(0,T.jsxs)(ot,{children:[(0,T.jsx)(st,{children:b(x||f?`file_name`:`folder_3`)}),(0,T.jsx)(ct,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),mn())},placeholder:Sn?b(`count_items_selected`,{count:N.size}):void 0,readOnly:Sn,spellCheck:!1,value:At}),x&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(st,{children:b(`files_of_type`)}),(0,T.jsx)(ye,{onChange:e=>vt(e===`all`||e===`supported`?e:Number(e)),options:C.length>0?[...C.map((e,t)=>({value:String(t),label:gt(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...S.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${S.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(E)})]})]}),(0,T.jsxs)(lt,{children:[(0,T.jsx)(ut,{onClick:y,type:`button`,children:b(`cancel`)}),(0,T.jsxs)(dt,{disabled:bt||St!==null||(f?$.length===0:N.size===0&&$.length===0&&!ln),onClick:mn,type:`button`,children:[(0,T.jsx)(t,{size:12}),f?b(`save_as`):Sn?b(`select_count_files`,{count:N.size}):b(fn?`select_this_folder`:`select_this_file`)]})]}),H!==null&&(0,T.jsx)(Pe,{conflicts:[{source:H.path,destination:H.path,name:v(H.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:H.size,targetModified:H.modified,targetCreated:H.created,samePath:!1,suggestedName:Qe(H.path)}],defaultAction:q?.conflictDefaultAction??d().conflictDefaultAction,move:!1,onResolve:e=>{let t=H.path;jt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Xe(Y,e);Re([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=M?.entries.find(e=>g(e.fullPath)===g(t));jt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:q?.conflictRememberChoice??d().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),kt&&(0,T.jsx)(Ve,{items:kt.direction===`back`?[...I].reverse().map((e,t)=>({label:Ce(e),icon:(0,T.jsx)(je,{location:e}),tooltip:e,onSelect:()=>{B(null),Zt(`back`,I.length-1-t)}})):R.map((e,t)=>({label:Ce(e),icon:(0,T.jsx)(je,{location:e}),tooltip:e,onSelect:()=>{B(null),Zt(`forward`,t)}})),onClose:()=>B(null),x:kt.x,y:kt.y})]}),Tn=(0,T.jsxs)($e,{$inline:c,role:`dialog`,"aria-modal":!c,children:[!c&&(0,T.jsxs)(et,{children:[(0,T.jsxs)(tt,{children:[(0,T.jsx)(r,{size:16}),b(f?`save_as`:x?`choose_a_file`:`choose_a_folder`)]}),(0,T.jsx)(be,{onClick:y,title:b(`cancel`),type:`button`,children:(0,T.jsx)(n,{size:12})})]}),(0,T.jsxs)(nt,{children:[(0,T.jsx)(Me,{activeKind:Mt===`overview`?`home`:Mt===`gallery`?`gallery`:`files`,currentPath:Y,drives:Tt,hiddenPanels:[`share`],hiddenViews:x?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:F.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>J(e),onOpenView:e=>{e===`home`?(P(new Set),V(x?``:v(Y)),Nt(`overview`)):e===`gallery`&&x&&(P(new Set),V(``),Nt(`gallery`))},places:F,recent:Dt,recentLimit:10}),(0,T.jsx)(rt,{children:Mt===`overview`?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(qe,{drives:Tt,theme:xe,historyVersion:0,homePath:F.find(e=>e.kind===`home`)?.path??``,onOpen:e=>J(e),onPick:x?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:hn,places:F,readOnly:!0,recent:Dt,recentLimit:10,visibilityVersion:0}),wn(V)]}):Mt===`gallery`?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Ke,{onPick:e=>k([e]),onSelectionChange:hn,showCheckboxes:q?.showCheckboxes??d().showCheckboxes,view:{...ge(),columns:[]}}),wn(V)]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(it,{children:[(0,T.jsx)(D,{disabled:I.length===0,onClick:Yt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,T.jsx)(le,{})}),(0,T.jsx)(D,{disabled:R.length===0,onClick:Xt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();B({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,T.jsx)(ne,{})}),(0,T.jsx)(D,{disabled:!Qt,onClick:()=>Qt&&J(Qt),title:b(`up_one_level`),type:`button`,children:(0,T.jsx)(ce,{})}),(0,T.jsx)(Ne,{onNavigate:J,path:Y}),(0,T.jsx)(D,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,T.jsx)(i,{})}),(0,T.jsx)(D,{onClick:xn,title:b(`search`),type:`button`,children:(0,T.jsx)(ee,{})}),we.available&&(0,T.jsx)(D,{onClick:e=>we.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,T.jsx)(oe,{})})]}),U.open&&(0,T.jsx)(ke,{current:Z,focusToken:It,matchCase:U.matchCase,mode:U.mode,onClose:()=>{W(e=>({...e,open:!1,query:``})),G(0)},onMatchCase:()=>W(e=>({...e,matchCase:!e.matchCase})),onMode:()=>W(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Cn(1),onPrevious:()=>Cn(-1),onQuery:e=>W(t=>({...t,query:e})),onRegex:()=>W(e=>({...e,regex:!e.regex})),query:U.query,regex:U.regex,total:X.length,onSelectMatches:()=>Bt(e=>e+1)}),(0,T.jsx)(Oe,{allowBackgroundMenu:!0,confirmDelete:q?.confirmDelete??d().confirmDelete,enableShortcuts:!0,error:St,find:on,selectMatchesToken:zt,imageStripHeight:qt,loading:bt,listing:rn,onImageStripHeight:Jt,onOpen:vn,onOpenExternally:_n,onOpenFile:vn,onSelectEntry:gn,onRefresh:()=>Ft(e=>e+1),onSelectionChange:hn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:q?.openOnSingleClick??d().openOnSingleClick,refreshToken:Pt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:q?.showCheckboxes??d().showCheckboxes,showDetails:!1,showImages:cn,singleSelect:!a,view:sn}),wn(yn)]})})]}),K&&(0,T.jsx)(Fe,{creationOnly:!0,directory:Y,menu:{x:K.x,y:K.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:x?e=>void bn(e):void 0,onCreateFolder:()=>void bn(null),shortcuts:Ie()})]});return c?Tn:(0,Je.createPortal)((0,T.jsx)(We,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&y()},children:Tn}),document.body)}function Xe(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Ze(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Qe(e){let t=v(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var $e=a.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:ae}
    ${({$inline:e})=>e?``:c}
`,et=a.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,tt=a.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,nt=a.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,rt=a.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,it=a.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,D=a.button`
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
`,at=a.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,ot=a.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,st=a.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ct=a(_e)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,lt=a(Ge)`
    gap: 7px;
`,ut=a(_)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,dt=a(h)`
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
`;function ft(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function pt({mode:t,save:r=!1,multiple:i,extensions:ee,types:a,typeIndex:ne=0,initial:ae,initialName:c=``,defaultExtension:l=``,lastExtension:oe=``}){let se=ie(),ce=re(),[u,le]=(0,w.useState)(null),ue=e(Se(u?.themeMode)),[de,d]=(0,w.useState)({}),[pe,me]=(0,w.useState)(null),[he,ge]=(0,w.useState)(null),[m,h]=(0,w.useState)(null),_e=(0,w.useRef)(0);(0,w.useEffect)(()=>{o.send({type:`app.ready`})},[]),(0,w.useEffect)(()=>(f(e=>new Promise(t=>{h({id:++_e.current,prompt:e,resolve:t})})),()=>f(null)),[]),(0,w.useEffect)(()=>{fe().then(le,()=>void 0)},[]),(0,w.useEffect)(()=>{b(u?.accentColor,u?.secondaryColor,ue)},[u?.accentColor,u?.secondaryColor,ue]),(0,w.useEffect)(()=>{y(u?.timeFormat,u?.timeFormatPattern),we(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let g=u?.defaultView??p(),_={mode:de.mode??g.mode,iconSize:de.iconSize??g.iconSize,gridSize:de.gridSize??g.gridSize,sort:`name`,sortDescending:!1,columns:pe??g.columns??[`type`,`size`,`modified`]},v=e=>d(t=>({...t,...e}));return(0,T.jsxs)(O,{children:[(0,T.jsxs)(mt,{children:[(0,T.jsx)(k,{children:(0,T.jsx)(te,{size:17})}),(0,T.jsx)(ht,{...ce,children:se(r?`save_as`:t===`file`?`choose_a_file`:`choose_a_folder`)}),(0,T.jsx)(Ce,{defaults:p(),onChange:v,onColumns:me,onShowImages:ge,showImages:he??g.showImages,view:_}),(0,T.jsx)(gt,{children:(0,T.jsx)(_t,{onClick:()=>o.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:se(`cancel`),type:`button`,children:(0,T.jsx)(n,{size:12})})})]}),(0,T.jsx)(vt,{children:(0,T.jsx)(E,{extensions:ee,types:ft(a),typeIndex:ne,initial:ae,initialName:c,defaultExtension:l,lastExtension:oe,inline:!0,mode:t,multiple:i,onCancel:()=>o.send({type:`pick.cancel`}),onSelect:(e,t,n)=>o.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:r,showImages:he??g.showImages,fileView:_,theme:ue})}),m&&(0,T.jsx)(C,{action:m.prompt.action,delaySeconds:m.prompt.delaySeconds,hits:m.prompt.hits,onCancel:()=>{m.resolve(!1),h(null)},onConfirm:()=>{m.resolve(!0),h(null)},permanent:m.prompt.permanent},m.id),(0,T.jsx)(x,{}),(0,T.jsx)(S,{}),(0,T.jsx)(s,{})]})}var O=a.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,mt=a.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,k=a.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,ht=a.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gt=a.div`
    display: flex;
    flex-shrink: 0;
`,_t=a.button`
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
`,vt=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{pt as PickerWindow};