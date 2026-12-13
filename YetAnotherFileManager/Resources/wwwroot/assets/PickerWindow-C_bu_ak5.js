import{A as e,C as t,E as n,P as r,S as i,g as ee,j as te,m as a,y as o}from"./dist-CYaT4qoF.js";import{D as ne,K as re,T as ie,V as s,_t as c,b as ae,l as oe,o as se,tt as ce,u as le,v as ue,w as l}from"./ConfirmDialog-D1iZ-nUX.js";import{C as de,S as u,a as fe,c as pe,k as d,r as f,s as me,u as p}from"./theme-DZeTjFF1.js";import{Bt as he,C as ge,Ct as _e,E as ve,Gt as m,Ht as ye,St as be,c as h,d as g,f as xe,h as Se,k as Ce,l as we,m as _,o as Te,sn as Ee,u as De,w as Oe,xt as ke}from"./main-D1w_Kv8I.js";import{h as Ae,l as je,m as Me}from"./operations-BkfuFjxi.js";import{D as Ne,F as Pe,J as Fe,St as Ie,Tt as Le,_ as v,b as Re,i as ze,m as Be,s as Ve,t as y,ut as He,x as Ue,y as We}from"./dialog-BM0CoyNM.js";import{t as Ge}from"./GalleryView-DgJcjTPz.js";import{t as Ke}from"./OverviewView-CwEPF9f_.js";var b=r(te(),1),qe=d();function Je(e,t){let n=new Map(t.map(e=>[u(e.path),e]));return t.every(t=>e.some(e=>u(e.fullPath)===u(t.path)))?e.map(e=>{let t=n.get(u(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var x=t();function S({initial:e=``,mode:t=`folder`,multiple:r=!1,extensions:ee,types:te,typeIndex:a=0,inline:o=!1,places:c,fileView:fe,showImages:pe,save:d=!1,initialName:f=``,defaultExtension:me=``,lastExtension:g=``,theme:Se,onCancel:_,onSelect:Te}){let v=i(),Be=Oe(),Ve=Ce(`picker`),y=t===`file`,S=ee??[],w=te??[],ft=me.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[T,pt]=(0,b.useState)(()=>{if(w.length===0)return S.length===0?`all`:`supported`;let e=e=>e.length===0?-1:w.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(a>=2&&a<=w.length)return a-1;let t=e(ft);if(t>=0)return t;let n=f.lastIndexOf(`.`),r=n>0?e([f.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(g.length>0?[g.startsWith(`.`)?g.toLowerCase():`.${g}`.toLowerCase()]:[]);return i>=0?i:a>=1&&a<=w.length?a-1:0}),mt=typeof T==`number`?w[T]??null:null,E=typeof T==`number`?mt?.extensions??[]:T===`supported`?S:[],ht=typeof T==`number`?T+1:0,D=(e,t=ht)=>Te(e,t,E[0]??``),gt=e=>w.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),_t=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},vt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:gt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},yt=e=>{pt(e),B(t=>vt(t,typeof e==`number`?w[e]??null:null))},[O,k]=(0,b.useState)(e),[A,j]=(0,b.useState)(null),[bt,xt]=(0,b.useState)(!0),[St,Ct]=(0,b.useState)(null),[M,N]=(0,b.useState)(()=>new Set),[wt,Tt]=(0,b.useState)(c??[]),[Et,Dt]=(0,b.useState)([]),[Ot,kt]=(0,b.useState)([]),[P,F]=(0,b.useState)([]),[I,L]=(0,b.useState)([]),[R,z]=(0,b.useState)(null),[At,B]=(0,b.useState)(()=>{let e=E[0]??``,t=f.lastIndexOf(`.`);return e.length===0||t<=0?f:gt(f.slice(t).toLowerCase())?f.slice(0,t)+e:f}),[V,jt]=(0,b.useState)(null),[H,Mt]=(0,b.useState)(`files`),[Nt,Pt]=(0,b.useState)(0),[U,W]=(0,b.useState)(he),[Ft,It]=(0,b.useState)(0),[Lt,G]=(0,b.useState)(0),[Rt,zt]=(0,b.useState)(0),[K,Bt]=(0,b.useState)(null),[Vt,Ht]=(0,b.useState)(null),[Ut,Wt]=(0,b.useState)(0),[q,Gt]=(0,b.useState)(null),[Kt,qt]=(0,b.useState)(()=>le().imageStripHeight);(0,b.useEffect)(()=>{re().then(Gt,()=>Gt(null))},[]),(0,b.useEffect)(()=>{c?Tt(c):l().then(Tt,()=>Tt([]))},[c]),(0,b.useEffect)(()=>{ae().then(Dt,()=>Dt([])),ie().then(kt,()=>kt([]))},[]),(0,b.useEffect)(()=>{let e=!0;return xt(!0),Ct(null),N(new Set),d||B(y?``:p(O)),ue(O||void 0,!0).then(t=>{e&&(j(t),k(t.path),d||B(y?``:p(t.path)),xt(!1))},t=>{e&&(Ct(t instanceof Error?t.message:String(t)),xt(!1))}),()=>{e=!1}},[O,Nt,y]),(0,b.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),W(e=>({...e,open:!0})),It(e=>e+1);return}if(e.key===`Escape`){U.open?(W(e=>({...e,open:!1,query:``})),G(0)):_();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Y();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Jt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),W(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),It(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||pn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,b.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Y()):(e.button===4||e.button===9)&&(e.preventDefault(),Jt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let J=e=>{let t=e.trim();t.length!==0&&u(t)!==u(O)&&(F(e=>[...e,O]),L([]),Mt(`files`),k(t))},Y=()=>{let e=P.at(-1);e!==void 0&&(F(e=>e.slice(0,-1)),L(e=>[O,...e]),k(e))},Jt=()=>{let e=I[0];e!==void 0&&(L(e=>e.slice(1)),F(e=>[...e,O]),k(e))},Yt=(e,t)=>{if(e===`back`){let e=P[t];if(e===void 0)return;F(P.slice(0,t)),L([...P.slice(t+1),O,...I]),k(e);return}let n=I[t];n!==void 0&&(F([...P,O,...I.slice(0,t)]),L(I.slice(t+1)),k(n))};(0,b.useEffect)(()=>{if(n.available)return Ee(`picker.navigation`,e=>{switch(e?.direction){case`back`:Y();break;case`forward`:Jt()}})});let X=A?.path??O,Xt=A?.parent??(O?de(O):null),Zt=(0,b.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,b.useEffect)(()=>{n.available&&X&&n.send({type:`fs.watch`,payload:{paths:[X],owner:Zt}})},[X,Zt]),(0,b.useEffect)(()=>{if(n.available)return()=>n.send({type:`fs.watch`,payload:{paths:[],owner:Zt}})},[Zt]),(0,b.useEffect)(()=>{if(!n.available||!X)return;let e=X;return Ee(`fs.measure`,t=>{typeof t?.path==`string`&&u(t.path)===u(e)&&ce(e).then(({sizes:t,counts:n})=>{j(r=>r&&u(r.path)===u(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[X]);let Qt=(0,b.useRef)(A);Qt.current=A;let $t=e=>{let t=Qt.current?.entries;return!t||!Je(t,e)?!1:(j(t=>{let n=t?Je(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,b.useEffect)(()=>{if(n.available&&X)return Ee(`fs.changed`,e=>{typeof e?.path==`string`&&u(e.path)===u(X)&&(e.entries&&e.entries.length>0&&$t(e.entries)||ue(X,!0,!1,0,void 0,void 0,!0).then(e=>{j(e);let t=new Set(e.entries.map(e=>e.fullPath));N(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[X]);let en=(A?.entries??[]).filter(e=>e.isDirectory||y&&(E.length===0||E.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),tn=A?{...A,entries:en}:null,nn=U.open&&U.query.length>0,Z=(0,b.useMemo)(()=>nn?en.filter(e=>ye(e.name,U)).map(e=>e.fullPath):[],[nn,en,U]);(0,b.useEffect)(()=>{G(0)},[U.query,U.matchCase,U.regex,A?.path]);let rn=Z.length===0?-1:Math.min(Lt,Z.length-1),an=(0,b.useMemo)(()=>({...U,currentPath:rn>=0?Z[rn]:null}),[U,rn,Z]),Q=q?.defaultView??le(),on=fe??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},sn=(pe??Q.showImages)&&on.mode===`list`,cn=!y||E.length===0,ln=M.size===1?[...M][0]:null,un=ln!==null&&(A?.entries.find(e=>e.fullPath===ln)?.isDirectory??!1),dn=!d&&cn&&(un||M.size===0&&At.trim().length===0),$=At.trim(),fn=$.length>0?Xe($)?$:Ye(X,$):null,pn=()=>{if(bt||St)return;if(d){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){se(v(`the_file_name_is_not_valid`));return}let t=E[0]??ft[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=Xe(e)?e+n:Ye(X,e+n);je([r]).then(e=>{if(!e[0]?.exists){D([r]);return}let t=A?.entries.find(e=>u(e.fullPath)===u(r));jt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>D([r]));return}let e=r?[...M]:[...M].slice(0,1);e.length>0?D(e):fn!==null&&$!==p(X)?D([fn]):cn&&X&&Te([X])},mn=(0,b.useCallback)(e=>{N(new Set(e));let t=e.length===1&&(de(e[0])!==X||A?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(d&&t)?B(p(e[0])):d||B(e.length===0&&!y?p(X):``)},[X,y,A,d]),hn=e=>{e.length!==0&&(d?B(p(e[0])):D(e))},gn=e=>{A?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):ne(e)},_n=e=>{A?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):d?B(p(e)):y&&D([e])},vn=e=>B(e),yn=async e=>{let t=K;if(Bt(null),!t||!X)return;let n=e===null?await Ae(X):await Me(X,e);n.ok&&n.path!==null&&(W(e=>({...e,open:!1,query:``})),e!==null&&pt(`all`),Pt(e=>e+1),window.setTimeout(()=>{Ht(n.path),Wt(e=>e+1)},120))},bn=()=>{W(e=>({...e,open:!0})),It(e=>e+1)},xn=!d&&r&&M.size>1,Sn=e=>{G(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},Cn=e=>(0,x.jsxs)(at,{children:[(0,x.jsxs)(ot,{children:[(0,x.jsx)(st,{children:v(y||d?`file_name`:`folder_3`)}),(0,x.jsx)(lt,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),pn())},placeholder:xn?v(`count_items_selected`,{count:M.size}):void 0,spellCheck:!1,value:At}),xn&&(0,x.jsx)(ct,{children:v(`count_items_selected`,{count:M.size})}),y&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(st,{children:v(`files_of_type`)}),(0,x.jsx)(ke,{onChange:e=>yt(e===`all`||e===`supported`?e:Number(e)),options:w.length>0?[...w.map((e,t)=>({value:String(t),label:_t(e)})),{value:`all`,label:`${v(`all_files`)} (*.*)`}]:[...S.length>0?[{value:`supported`,label:`${v(`supported_files`)} (${S.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${v(`all_files`)} (*.*)`}],value:String(T)})]})]}),(0,x.jsxs)(ut,{children:[(0,x.jsx)(dt,{onClick:_,type:`button`,children:v(`cancel`)}),(0,x.jsxs)(dt,{$primary:!0,disabled:bt||St!==null||(d?$.length===0:M.size===0&&$.length===0&&!cn),onClick:pn,type:`button`,children:[(0,x.jsx)(Ne,{size:12}),d?v(`save_as`):xn?v(`select_count_files`,{count:M.size}):v(dn?`select_this_folder`:`select_this_file`)]})]}),V!==null&&(0,x.jsx)(xe,{conflicts:[{source:V.path,destination:V.path,name:p(V.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:V.size,targetModified:V.modified,targetCreated:V.created,samePath:!1,suggestedName:Ze(V.path)}],defaultAction:q?.conflictDefaultAction??s().conflictDefaultAction,move:!1,onResolve:e=>{let t=V.path;jt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ye(X,e);je([t]).then(e=>{if(!e[0]?.exists){D([t]);return}let n=A?.entries.find(e=>u(e.fullPath)===u(t));jt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>D([t]))}else D([t])}},remember:q?.conflictRememberChoice??s().conflictRememberChoice,subtitle:v(`an_entry_with_that_name_already_exists`),title:v(`overwrite`)}),R&&(0,x.jsx)(_e,{items:R.direction===`back`?[...P].reverse().map((e,t)=>({label:Be(e),icon:(0,x.jsx)(ge,{location:e}),tooltip:e,onSelect:()=>{z(null),Yt(`back`,P.length-1-t)}})):I.map((e,t)=>({label:Be(e),icon:(0,x.jsx)(ge,{location:e}),tooltip:e,onSelect:()=>{z(null),Yt(`forward`,t)}})),onClose:()=>z(null),x:R.x,y:R.y})]}),wn=(0,x.jsxs)(Qe,{$inline:o,role:`dialog`,"aria-modal":!o,children:[!o&&(0,x.jsxs)($e,{children:[(0,x.jsxs)(et,{children:[(0,x.jsx)(Fe,{size:16}),v(d?`save_as`:y?`choose_a_file`:`choose_a_folder`)]}),(0,x.jsx)(tt,{onClick:_,title:v(`cancel`),type:`button`,children:(0,x.jsx)(Pe,{size:12})})]}),(0,x.jsxs)(nt,{children:[(0,x.jsx)(h,{activeKind:H===`overview`?`home`:H===`gallery`?`gallery`:`files`,currentPath:X,drives:Et,hiddenPanels:[`share`],hiddenViews:y?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:wt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>J(e),onOpenView:e=>{e===`home`?(N(new Set),B(y?``:p(X)),Mt(`overview`)):e===`gallery`&&y&&(N(new Set),B(``),Mt(`gallery`))},places:wt,recent:Ot,recentLimit:10}),(0,x.jsx)(rt,{children:H===`overview`?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Ke,{drives:Et,theme:Se,historyVersion:0,homePath:wt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>J(e),onPick:y?e=>D([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:mn,places:wt,readOnly:!0,recent:Ot,recentLimit:10,visibilityVersion:0}),Cn(B)]}):H===`gallery`?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Ge,{onPick:e=>D([e]),onSelectionChange:mn,showCheckboxes:q?.showCheckboxes??s().showCheckboxes,view:{...oe(),columns:[]}}),Cn(B)]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(it,{children:[(0,x.jsx)(C,{disabled:P.length===0,onClick:Y,onContextMenu:e=>{if(P.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();z({x:t.left,y:t.bottom+4,direction:`back`})},title:v(`back`),type:`button`,children:(0,x.jsx)(We,{})}),(0,x.jsx)(C,{disabled:I.length===0,onClick:Jt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();z({x:t.left,y:t.bottom+4,direction:`forward`})},title:v(`forward`),type:`button`,children:(0,x.jsx)(Re,{})}),(0,x.jsx)(C,{disabled:!Xt,onClick:()=>Xt&&J(Xt),title:v(`up_one_level`),type:`button`,children:(0,x.jsx)(Ue,{})}),(0,x.jsx)(we,{onNavigate:J,path:X}),(0,x.jsx)(C,{onClick:e=>Bt({x:e.clientX,y:e.clientY}),title:v(`new_folder_or_file`),type:`button`,children:(0,x.jsx)(Ie,{})}),(0,x.jsx)(C,{onClick:bn,title:v(`search`),type:`button`,children:(0,x.jsx)(Le,{})}),Ve.available&&(0,x.jsx)(C,{onClick:e=>Ve.open(e.clientX,e.clientY),title:v(`selection_menu`),type:`button`,children:(0,x.jsx)(He,{})})]}),U.open&&(0,x.jsx)(De,{current:rn,focusToken:Ft,matchCase:U.matchCase,mode:U.mode,onClose:()=>{W(e=>({...e,open:!1,query:``})),G(0)},onMatchCase:()=>W(e=>({...e,matchCase:!e.matchCase})),onMode:()=>W(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Sn(1),onPrevious:()=>Sn(-1),onQuery:e=>W(t=>({...t,query:e})),onRegex:()=>W(e=>({...e,regex:!e.regex})),query:U.query,regex:U.regex,total:Z.length,onSelectMatches:()=>zt(e=>e+1)}),(0,x.jsx)(ve,{allowBackgroundMenu:!0,confirmDelete:q?.confirmDelete??s().confirmDelete,enableShortcuts:!0,error:St,find:an,selectMatchesToken:Rt,imageStripHeight:Kt,loading:bt,listing:tn,onImageStripHeight:qt,onOpen:_n,onOpenExternally:gn,onOpenFile:_n,onSelectEntry:hn,onRefresh:()=>Pt(e=>e+1),onSelectionChange:mn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:q?.openOnSingleClick??s().openOnSingleClick,refreshToken:Nt,pendingRename:Vt,pendingRenameToken:Ut,showCheckboxes:q?.showCheckboxes??s().showCheckboxes,showDetails:!1,showImages:sn,singleSelect:!r,view:on}),Cn(vn)]})})]}),K&&(0,x.jsx)(be,{creationOnly:!0,directory:X,menu:{x:K.x,y:K.y,paths:[],background:!0},onClose:()=>Bt(null),onCreateFile:y?e=>void yn(e):void 0,onCreateFolder:()=>void yn(null),shortcuts:m()})]});return o?wn:(0,qe.createPortal)((0,x.jsx)(ze,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&_()},children:wn}),document.body)}function Ye(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function Xe(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ze(e){let t=p(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Qe=e.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:Ve}
    ${({$inline:e})=>e?``:Be}
`,$e=e.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,et=e.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,tt=e.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,nt=e.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,rt=e.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,it=e.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,C=e.button`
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
`,at=e.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,ot=e.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,st=e.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ct=e.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,lt=e.input`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,ut=e(y)`
    gap: 7px;
`,dt=e.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border: 1px solid ${({$primary:e})=>e?`transparent`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$primary:e})=>e?`var(--accent-gradient)`:`transparent`};
    color: ${({$primary:e})=>e?`#fff`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: ${({$primary:e})=>e?`transparent`:`var(--border-color-hover)`};
        color: ${({$primary:e})=>e?`#fff`:`var(--text-primary)`};
        filter: ${({$primary:e})=>e?`brightness(1.08)`:`none`};
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`;function w(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function ft({mode:e,save:t=!1,multiple:r,extensions:te,types:ne,typeIndex:ie=0,initial:s,initialName:ae=``,defaultExtension:oe=``,lastExtension:se=``}){let ce=i(),ue=o(),[l,de]=(0,b.useState)(null),u=a(fe(l?.themeMode)),[d,p]=(0,b.useState)({}),[he,ge]=(0,b.useState)(null),[_e,ve]=(0,b.useState)(null),[m,ye]=(0,b.useState)(null),be=(0,b.useRef)(0);(0,b.useEffect)(()=>{n.send({type:`app.ready`})},[]),(0,b.useEffect)(()=>(c(e=>new Promise(t=>{ye({id:++be.current,prompt:e,resolve:t})})),()=>c(null)),[]),(0,b.useEffect)(()=>{re().then(de,()=>void 0)},[]),(0,b.useEffect)(()=>{f(l?.accentColor,l?.secondaryColor,u)},[l?.accentColor,l?.secondaryColor,u]),(0,b.useEffect)(()=>{pe(l?.timeFormat,l?.timeFormatPattern),me(l?.relativeTime,l?.relativeTimeWindowMinutes)},[l?.timeFormat,l?.timeFormatPattern,l?.relativeTime,l?.relativeTimeWindowMinutes]);let h=l?.defaultView??le(),xe={mode:d.mode??h.mode,iconSize:d.iconSize??h.iconSize,gridSize:d.gridSize??h.gridSize,sort:`name`,sortDescending:!1,columns:he??h.columns??[`type`,`size`,`modified`]},Ce=e=>p(t=>({...t,...e}));return(0,x.jsxs)(T,{children:[(0,x.jsxs)(pt,{children:[(0,x.jsx)(mt,{children:(0,x.jsx)(v,{size:17})}),(0,x.jsx)(E,{...ue,children:ce(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,x.jsx)(Te,{onChange:Ce,onColumns:ge,onShowImages:ve,showImages:_e??h.showImages,view:xe}),(0,x.jsx)(ht,{children:(0,x.jsx)(D,{onClick:()=>n.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ce(`cancel`),type:`button`,children:(0,x.jsx)(Pe,{size:12})})})]}),(0,x.jsx)(gt,{children:(0,x.jsx)(S,{extensions:te,types:w(ne),typeIndex:ie,initial:s,initialName:ae,defaultExtension:oe,lastExtension:se,inline:!0,mode:e,multiple:r,onCancel:()=>n.send({type:`pick.cancel`}),onSelect:(e,t,r)=>n.send({type:`pick.submit`,payload:{paths:e,type:t,extension:r}}),save:t,showImages:_e??h.showImages,fileView:xe,theme:u})}),m&&(0,x.jsx)(Se,{action:m.prompt.action,delaySeconds:m.prompt.delaySeconds,hits:m.prompt.hits,onCancel:()=>{m.resolve(!1),ye(null)},onConfirm:()=>{m.resolve(!0),ye(null)},permanent:m.prompt.permanent},m.id),(0,x.jsx)(_,{}),(0,x.jsx)(g,{}),(0,x.jsx)(ee,{})]})}var T=e.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,pt=e.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,mt=e.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,E=e.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ht=e.div`
    display: flex;
    flex-shrink: 0;
`,D=e.button`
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
`,gt=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{ft as PickerWindow};