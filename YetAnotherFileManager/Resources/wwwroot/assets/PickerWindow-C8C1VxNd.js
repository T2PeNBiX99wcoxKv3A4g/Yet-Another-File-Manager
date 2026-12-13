import{A as e,C as t,E as n,P as r,S as i,g as ee,j as te,m as a,y as o}from"./dist-CYaT4qoF.js";import{C as ne,S as re,T as ie,W as ae,_t as s,c as oe,g as se,i as ce,s as le,tt as ue,v as de,z as c}from"./dialogs-CKZo4q-c.js";import{D as fe,L as l,T as u,a as pe,c as d,d as f,l as p,m as me,r as he}from"./theme-CNMNQP2Z.js";import{C as ge,Ct as _e,M as ve,c as m,ct as h,d as ye,f as be,ft as g,h as _,l as xe,m as Se,o as v,st as Ce,u as we,w as Te,zt as Ee}from"./main-DrztLs6c.js";import{h as De,l as Oe,m as ke}from"./operations-BU04R09A.js";import{J as Ae,K as je,k as Me,o as Ne}from"./dragResize-TosuRhCY.js";import{C as Pe,W as Fe,_ as Ie,g as Le,h as Re,j as ze,ot as Be,p as Ve,r as He,u as y,vt as Ue,xt as We}from"./panel-B7GEJYAG.js";import{a as Ge,c as b,r as Ke,s as x,t as qe}from"./dialog-BAjBwiua.js";import{t as Je}from"./GalleryView-BIYnkF8P.js";import{t as Ye}from"./OverviewView-BzIhRax4.js";var S=r(te(),1),Xe=l();function Ze(e,t){let n=new Map(t.map(e=>[u(e.path),e]));return t.every(t=>e.some(e=>u(e.fullPath)===u(t.path)))?e.map(e=>{let t=n.get(u(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var C=t();function w({initial:e=``,mode:t=`folder`,multiple:r=!1,extensions:ee,types:te,typeIndex:a=0,inline:o=!1,places:s,fileView:l,showImages:pe,save:d=!1,initialName:p=``,defaultExtension:he=``,lastExtension:h=``,theme:ye,onCancel:_,onSelect:Se}){let v=i(),Ve=Te(),He=Ne(`picker`),y=t===`file`,b=ee??[],x=te??[],qe=he.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[w,ht]=(0,S.useState)(()=>{if(x.length===0)return b.length===0?`all`:`supported`;let e=e=>e.length===0?-1:x.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(a>=2&&a<=x.length)return a-1;let t=e(qe);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(h.length>0?[h.startsWith(`.`)?h.toLowerCase():`.${h}`.toLowerCase()]:[]);return i>=0?i:a>=1&&a<=x.length?a-1:0}),gt=typeof w==`number`?x[w]??null:null,E=typeof w==`number`?gt?.extensions??[]:w===`supported`?b:[],_t=typeof w==`number`?w+1:0,D=(e,t=_t)=>Se(e,t,E[0]??``),vt=e=>x.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),yt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},bt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:vt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},xt=e=>{ht(e),B(t=>bt(t,typeof e==`number`?x[e]??null:null))},[O,k]=(0,S.useState)(e),[A,St]=(0,S.useState)(null),[Ct,wt]=(0,S.useState)(!0),[Tt,Et]=(0,S.useState)(null),[j,M]=(0,S.useState)(()=>new Set),[N,Dt]=(0,S.useState)(s??[]),[Ot,kt]=(0,S.useState)([]),[At,jt]=(0,S.useState)([]),[P,F]=(0,S.useState)([]),[I,L]=(0,S.useState)([]),[R,z]=(0,S.useState)(null),[Mt,B]=(0,S.useState)(()=>{let e=E[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:vt(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[V,Nt]=(0,S.useState)(null),[H,Pt]=(0,S.useState)(`files`),[Ft,It]=(0,S.useState)(0),[U,W]=(0,S.useState)(je),[Lt,Rt]=(0,S.useState)(0),[zt,G]=(0,S.useState)(0),[Bt,Vt]=(0,S.useState)(0),[K,Ht]=(0,S.useState)(null),[Ut,Wt]=(0,S.useState)(null),[Gt,Kt]=(0,S.useState)(0),[q,qt]=(0,S.useState)(null),[Jt,Yt]=(0,S.useState)(()=>oe().imageStripHeight);(0,S.useEffect)(()=>{ae().then(qt,()=>qt(null))},[]),(0,S.useEffect)(()=>{s?Dt(s):re().then(Dt,()=>Dt([]))},[s]),(0,S.useEffect)(()=>{de().then(kt,()=>kt([])),ne().then(jt,()=>jt([]))},[]),(0,S.useEffect)(()=>{let e=!0;return wt(!0),Et(null),M(new Set),d||B(y?``:f(O)),se(O||void 0,!0).then(t=>{e&&(St(t),k(t.path),d||B(y?``:f(t.path)),wt(!1))},t=>{e&&(Et(me(t)),wt(!1))}),()=>{e=!1}},[O,Ft,y]),(0,S.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),W(e=>({...e,open:!0})),Rt(e=>e+1);return}if(e.key===`Escape`){U.open?(W(e=>({...e,open:!1,query:``})),G(0)):_();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Y();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),W(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Rt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||hn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,S.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Y()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let J=e=>{let t=e.trim();t.length!==0&&u(t)!==u(O)&&(F(e=>[...e,O]),L([]),Pt(`files`),k(t))},Y=()=>{let e=P.at(-1);e!==void 0&&(F(e=>e.slice(0,-1)),L(e=>[O,...e]),k(e))},Xt=()=>{let e=I[0];e!==void 0&&(L(e=>e.slice(1)),F(e=>[...e,O]),k(e))},Zt=(e,t)=>{if(e===`back`){let e=P[t];if(e===void 0)return;F(P.slice(0,t)),L([...P.slice(t+1),O,...I]),k(e);return}let n=I[t];n!==void 0&&(F([...P,O,...I.slice(0,t)]),L(I.slice(t+1)),k(n))};(0,S.useEffect)(()=>{if(n.available)return Ee(`picker.navigation`,e=>{switch(e?.direction){case`back`:Y();break;case`forward`:Xt()}})});let X=A?.path??O,Qt=A?.parent??(O?fe(O):null),$t=(0,S.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,S.useEffect)(()=>{n.available&&X&&n.send({type:`fs.watch`,payload:{paths:[X],owner:$t}})},[X,$t]),(0,S.useEffect)(()=>{if(n.available)return()=>n.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,S.useEffect)(()=>{if(!n.available||!X)return;let e=X;return Ee(`fs.measure`,t=>{typeof t?.path==`string`&&u(t.path)===u(e)&&ue(e).then(({sizes:t,counts:n})=>{St(r=>r&&u(r.path)===u(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let en=(0,S.useRef)(A);en.current=A;let tn=e=>{let t=en.current?.entries;return!t||!Ze(t,e)?!1:(St(t=>{let n=t?Ze(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,S.useEffect)(()=>{if(n.available&&X)return Ee(`fs.changed`,e=>{typeof e?.path==`string`&&u(e.path)===u(X)&&(e.entries&&e.entries.length>0&&tn(e.entries)||se(X,!0,!1,0,void 0,void 0,!0).then(e=>{St(e);let t=new Set(e.entries.map(e=>e.fullPath));M(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let nn=(A?.entries??[]).filter(e=>e.isDirectory||y&&(E.length===0||E.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=A?{...A,entries:nn}:null,an=U.open&&U.query.length>0,Z=(0,S.useMemo)(()=>an?nn.filter(e=>Ae(e.name,U)).map(e=>e.fullPath):[],[an,nn,U]);(0,S.useEffect)(()=>{G(0)},[U.query,U.matchCase,U.regex,A?.path]);let on=Z.length===0?-1:Math.min(zt,Z.length-1),sn=(0,S.useMemo)(()=>({...U,currentPath:on>=0?Z[on]:null}),[U,on,Z]),Q=q?.defaultView??oe(),cn=l??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},ln=(pe??Q.showImages)&&cn.mode===`list`,un=!y||E.length===0,dn=j.size===1?[...j][0]:null,fn=dn!==null&&(A?.entries.find(e=>e.fullPath===dn)?.isDirectory??!1),pn=!d&&un&&(fn||j.size===0&&Mt.trim().length===0),$=Mt.trim(),mn=$.length>0?$e($)?$:Qe(X,$):null,hn=()=>{if(Ct||Tt)return;if(d){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){ce(v(`the_file_name_is_not_valid`));return}let t=E[0]??qe[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=$e(e)?e+n:Qe(X,e+n);Oe([r]).then(e=>{if(!e[0]?.exists){D([r]);return}let t=A?.entries.find(e=>u(e.fullPath)===u(r));Nt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>D([r]));return}let e=r?[...j]:[...j].slice(0,1);e.length>0?D(e):mn!==null&&$!==f(X)?D([mn]):un&&X&&Se([X])},gn=(0,S.useCallback)(e=>{M(new Set(e));let t=e.length===1&&(fe(e[0])!==X||A?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(d&&t)?B(f(e[0])):d||B(e.length===0&&!y?f(X):``)},[X,y,A,d]),_n=e=>{e.length!==0&&(d?B(f(e[0])):D(e))},vn=e=>{A?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):ie(e)},yn=e=>{A?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):d?B(f(e)):y&&D([e])},bn=e=>B(e),xn=async e=>{let t=K;if(Ht(null),!t||!X)return;let n=e===null?await De(X):await ke(X,e);n.ok&&n.path!==null&&(W(e=>({...e,open:!1,query:``})),e!==null&&ht(`all`),It(e=>e+1),window.setTimeout(()=>{Wt(n.path),Kt(e=>e+1)},120))},Sn=()=>{W(e=>({...e,open:!0})),Rt(e=>e+1)},Cn=!d&&r&&j.size>1,wn=e=>{G(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Tn=e=>(0,C.jsxs)(st,{children:[(0,C.jsxs)(ct,{children:[(0,C.jsx)(lt,{children:v(y||d?`file_name`:`folder_3`)}),(0,C.jsx)(dt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),hn())},placeholder:Cn?v(`count_items_selected`,{count:j.size}):void 0,spellCheck:!1,value:Mt}),Cn&&(0,C.jsx)(ut,{children:v(`count_items_selected`,{count:j.size})}),y&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(lt,{children:v(`files_of_type`)}),(0,C.jsx)(Ce,{onChange:e=>xt(e===`all`||e===`supported`?e:Number(e)),options:x.length>0?[...x.map((e,t)=>({value:String(t),label:yt(e)})),{value:`all`,label:`${v(`all_files`)} (*.*)`}]:[...b.length>0?[{value:`supported`,label:`${v(`supported_files`)} (${b.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${v(`all_files`)} (*.*)`}],value:String(w)})]})]}),(0,C.jsxs)(ft,{children:[(0,C.jsx)(pt,{onClick:_,type:`button`,children:v(`cancel`)}),(0,C.jsxs)(mt,{disabled:Ct||Tt!==null||(d?$.length===0:j.size===0&&$.length===0&&!un),onClick:hn,type:`button`,children:[(0,C.jsx)(Pe,{size:12}),d?v(`save_as`):Cn?v(`select_count_files`,{count:j.size}):v(pn?`select_this_folder`:`select_this_file`)]})]}),V!==null&&(0,C.jsx)(be,{conflicts:[{source:V.path,destination:V.path,name:f(V.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:V.size,targetModified:V.modified,targetCreated:V.created,samePath:!1,suggestedName:et(V.path)}],defaultAction:q?.conflictDefaultAction??c().conflictDefaultAction,move:!1,onResolve:e=>{let t=V.path;Nt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Qe(X,e);Oe([t]).then(e=>{if(!e[0]?.exists){D([t]);return}let n=A?.entries.find(e=>u(e.fullPath)===u(t));Nt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>D([t]))}else D([t])}},remember:q?.conflictRememberChoice??c().conflictRememberChoice,subtitle:v(`an_entry_with_that_name_already_exists`),title:v(`overwrite`)}),R&&(0,C.jsx)(Me,{items:R.direction===`back`?[...P].reverse().map((e,t)=>({label:Ve(e),icon:(0,C.jsx)(ge,{location:e}),tooltip:e,onSelect:()=>{z(null),Zt(`back`,P.length-1-t)}})):I.map((e,t)=>({label:Ve(e),icon:(0,C.jsx)(ge,{location:e}),tooltip:e,onSelect:()=>{z(null),Zt(`forward`,t)}})),onClose:()=>z(null),x:R.x,y:R.y})]}),En=(0,C.jsxs)(tt,{$inline:o,role:`dialog`,"aria-modal":!o,children:[!o&&(0,C.jsxs)(nt,{children:[(0,C.jsxs)(rt,{children:[(0,C.jsx)(Fe,{size:16}),v(d?`save_as`:y?`choose_a_file`:`choose_a_folder`)]}),(0,C.jsx)(Ge,{onClick:_,title:v(`cancel`),type:`button`,children:(0,C.jsx)(ze,{size:12})})]}),(0,C.jsxs)(it,{children:[(0,C.jsx)(m,{activeKind:H===`overview`?`home`:H===`gallery`?`gallery`:`files`,currentPath:X,drives:Ot,hiddenPanels:[`share`],hiddenViews:y?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:N.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>J(e),onOpenView:e=>{e===`home`?(M(new Set),B(y?``:f(X)),Pt(`overview`)):e===`gallery`&&y&&(M(new Set),B(``),Pt(`gallery`))},places:N,recent:At,recentLimit:10}),(0,C.jsx)(at,{children:H===`overview`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ye,{drives:Ot,theme:ye,historyVersion:0,homePath:N.find(e=>e.kind===`home`)?.path??``,onOpen:e=>J(e),onPick:y?e=>D([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:gn,places:N,readOnly:!0,recent:At,recentLimit:10,visibilityVersion:0}),Tn(B)]}):H===`gallery`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Je,{onPick:e=>D([e]),onSelectionChange:gn,showCheckboxes:q?.showCheckboxes??c().showCheckboxes,view:{...le(),columns:[]}}),Tn(B)]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(ot,{children:[(0,C.jsx)(T,{disabled:P.length===0,onClick:Y,onContextMenu:e=>{if(P.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();z({x:t.left,y:t.bottom+4,direction:`back`})},title:v(`back`),type:`button`,children:(0,C.jsx)(Re,{})}),(0,C.jsx)(T,{disabled:I.length===0,onClick:Xt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();z({x:t.left,y:t.bottom+4,direction:`forward`})},title:v(`forward`),type:`button`,children:(0,C.jsx)(Le,{})}),(0,C.jsx)(T,{disabled:!Qt,onClick:()=>Qt&&J(Qt),title:v(`up_one_level`),type:`button`,children:(0,C.jsx)(Ie,{})}),(0,C.jsx)(xe,{onNavigate:J,path:X}),(0,C.jsx)(T,{onClick:e=>Ht({x:e.clientX,y:e.clientY}),title:v(`new_folder_or_file`),type:`button`,children:(0,C.jsx)(Ue,{})}),(0,C.jsx)(T,{onClick:Sn,title:v(`search`),type:`button`,children:(0,C.jsx)(We,{})}),He.available&&(0,C.jsx)(T,{onClick:e=>He.open(e.clientX,e.clientY),title:v(`selection_menu`),type:`button`,children:(0,C.jsx)(Be,{})})]}),U.open&&(0,C.jsx)(we,{current:on,focusToken:Lt,matchCase:U.matchCase,mode:U.mode,onClose:()=>{W(e=>({...e,open:!1,query:``})),G(0)},onMatchCase:()=>W(e=>({...e,matchCase:!e.matchCase})),onMode:()=>W(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>wn(1),onPrevious:()=>wn(-1),onQuery:e=>W(t=>({...t,query:e})),onRegex:()=>W(e=>({...e,regex:!e.regex})),query:U.query,regex:U.regex,total:Z.length,onSelectMatches:()=>Vt(e=>e+1)}),(0,C.jsx)(ve,{allowBackgroundMenu:!0,confirmDelete:q?.confirmDelete??c().confirmDelete,enableShortcuts:!0,error:Tt,find:sn,selectMatchesToken:Bt,imageStripHeight:Jt,loading:Ct,listing:rn,onImageStripHeight:Yt,onOpen:yn,onOpenExternally:vn,onOpenFile:yn,onSelectEntry:_n,onRefresh:()=>It(e=>e+1),onSelectionChange:gn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:q?.openOnSingleClick??c().openOnSingleClick,refreshToken:Ft,pendingRename:Ut,pendingRenameToken:Gt,showCheckboxes:q?.showCheckboxes??c().showCheckboxes,showDetails:!1,showImages:ln,singleSelect:!r,view:cn}),Tn(bn)]})})]}),K&&(0,C.jsx)(g,{creationOnly:!0,directory:X,menu:{x:K.x,y:K.y,paths:[],background:!0},onClose:()=>Ht(null),onCreateFile:y?e=>void xn(e):void 0,onCreateFolder:()=>void xn(null),shortcuts:_e()})]});return o?En:(0,Xe.createPortal)((0,C.jsx)(Ke,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&_()},children:En}),document.body)}function Qe(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function $e(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function et(e){let t=f(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var tt=e.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:He}
    ${({$inline:e})=>e?``:y}
`,nt=e.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,rt=e.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,it=e.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,at=e.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,ot=e.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,T=e.button`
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
`,st=e.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,ct=e.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,lt=e.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ut=e.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,dt=e(h)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,ft=e(qe)`
    gap: 7px;
`,pt=e(x)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,mt=e(b)`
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
`;function ht(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function gt({mode:e,save:t=!1,multiple:r,extensions:te,types:ne,typeIndex:re=0,initial:ie,initialName:se=``,defaultExtension:ce=``,lastExtension:le=``}){let ue=i(),de=o(),[c,fe]=(0,S.useState)(null),l=a(pe(c?.themeMode)),[u,f]=(0,S.useState)({}),[me,ge]=(0,S.useState)(null),[_e,ve]=(0,S.useState)(null),[m,h]=(0,S.useState)(null),be=(0,S.useRef)(0);(0,S.useEffect)(()=>{n.send({type:`app.ready`})},[]),(0,S.useEffect)(()=>(s(e=>new Promise(t=>{h({id:++be.current,prompt:e,resolve:t})})),()=>s(null)),[]),(0,S.useEffect)(()=>{ae().then(fe,()=>void 0)},[]),(0,S.useEffect)(()=>{he(c?.accentColor,c?.secondaryColor,l)},[c?.accentColor,c?.secondaryColor,l]),(0,S.useEffect)(()=>{p(c?.timeFormat,c?.timeFormatPattern),d(c?.relativeTime,c?.relativeTimeWindowMinutes)},[c?.timeFormat,c?.timeFormatPattern,c?.relativeTime,c?.relativeTimeWindowMinutes]);let g=c?.defaultView??oe(),xe={mode:u.mode??g.mode,iconSize:u.iconSize??g.iconSize,gridSize:u.gridSize??g.gridSize,sort:`name`,sortDescending:!1,columns:me??g.columns??[`type`,`size`,`modified`]},Ce=e=>f(t=>({...t,...e}));return(0,C.jsxs)(E,{children:[(0,C.jsxs)(_t,{children:[(0,C.jsx)(D,{children:(0,C.jsx)(Ve,{size:17})}),(0,C.jsx)(vt,{...de,children:ue(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,C.jsx)(v,{onChange:Ce,onColumns:ge,onShowImages:ve,showImages:_e??g.showImages,view:xe}),(0,C.jsx)(yt,{children:(0,C.jsx)(bt,{onClick:()=>n.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ue(`cancel`),type:`button`,children:(0,C.jsx)(ze,{size:12})})})]}),(0,C.jsx)(xt,{children:(0,C.jsx)(w,{extensions:te,types:ht(ne),typeIndex:re,initial:ie,initialName:se,defaultExtension:ce,lastExtension:le,inline:!0,mode:e,multiple:r,onCancel:()=>n.send({type:`pick.cancel`}),onSelect:(e,t,r)=>n.send({type:`pick.submit`,payload:{paths:e,type:t,extension:r}}),save:t,showImages:_e??g.showImages,fileView:xe,theme:l})}),m&&(0,C.jsx)(_,{action:m.prompt.action,delaySeconds:m.prompt.delaySeconds,hits:m.prompt.hits,onCancel:()=>{m.resolve(!1),h(null)},onConfirm:()=>{m.resolve(!0),h(null)},permanent:m.prompt.permanent},m.id),(0,C.jsx)(Se,{}),(0,C.jsx)(ye,{}),(0,C.jsx)(ee,{})]})}var E=e.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,_t=e.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,D=e.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,vt=e.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yt=e.div`
    display: flex;
    flex-shrink: 0;
`,bt=e.button`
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
`,xt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{gt as PickerWindow};