import{A as e,C as t,N as n,S as r,T as i,g as ee,k as a,m as o,y as s}from"./dist-Ct-XC0S-.js";import{A as te,E as ne,K as c,N as re,St as l,Z as ie,f as ae,g as oe,h as se,j as ce,n as le,o as u,w as ue}from"./ConfirmDialog-1F54sfI3.js";import{C as d,S as f,a as p,c as m,k as de,r as h,s as fe,u as g}from"./theme-C8KR5QIf.js";import{$ as pe,C as _,E as me,Et as v,It as he,Kt as ge,Wt as y,c as _e,d as b,dt as ve,et as ye,f as be,ft as xe,h as Se,ht as Ce,k as we,l as Te,lt as x,m as Ee,nt as De,o as S,on as Oe,pt as ke,rn as Ae,tn as je,tt as Me,u as Ne,w as Pe,xn as Fe,yt as Ie}from"./main-oYPj8Ing.js";import{c as Le,m as Re,p as ze}from"./operations-CFAUBnRt.js";import{t as Be}from"./GalleryView-DNtr7_62.js";import{t as Ve}from"./OverviewView-BeBZUbo7.js";var C=n(e(),1),He=de(),w=t();function T({initial:e=``,mode:t=`folder`,multiple:n=!1,extensions:ee,types:a,typeIndex:o=0,inline:s=!1,places:l,fileView:le,showImages:u,save:p=!1,initialName:m=``,defaultExtension:de=``,lastExtension:h=``,theme:fe,onCancel:b,onSelect:Se}){let x=r(),Ee=Pe(),De=we(`picker`),S=t===`file`,T=ee??[],D=a??[],st=de.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[O,ct]=(0,C.useState)(()=>{if(D.length===0)return T.length===0?`all`:`supported`;let e=e=>e.length===0?-1:D.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=D.length)return o-1;let t=e(st);if(t>=0)return t;let n=m.lastIndexOf(`.`),r=n>0?e([m.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(h.length>0?[h.startsWith(`.`)?h.toLowerCase():`.${h}`.toLowerCase()]:[]);return i>=0?i:o>=1&&o<=D.length?o-1:0}),lt=typeof O==`number`?D[O]??null:null,k=typeof O==`number`?lt?.extensions??[]:O===`supported`?T:[],ut=typeof O==`number`?O+1:0,A=(e,t=ut)=>Se(e,t,k[0]??``),dt=e=>D.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ft=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},pt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:dt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},mt=e=>{ct(e),U(t=>pt(t,typeof e==`number`?D[e]??null:null))},[j,M]=(0,C.useState)(e),[N,ht]=(0,C.useState)(null),[gt,_t]=(0,C.useState)(!0),[vt,yt]=(0,C.useState)(null),[P,F]=(0,C.useState)(()=>new Set),[I,bt]=(0,C.useState)(l??[]),[xt,St]=(0,C.useState)([]),[Ct,wt]=(0,C.useState)([]),[L,R]=(0,C.useState)([]),[z,B]=(0,C.useState)([]),[V,H]=(0,C.useState)(null),[Tt,U]=(0,C.useState)(()=>{let e=k[0]??``,t=m.lastIndexOf(`.`);return e.length===0||t<=0?m:dt(m.slice(t).toLowerCase())?m.slice(0,t)+e:m}),[W,Et]=(0,C.useState)(null),[Dt,Ot]=(0,C.useState)(`files`),[kt,At]=(0,C.useState)(0),[G,K]=(0,C.useState)(je),[jt,Mt]=(0,C.useState)(0),[Nt,Pt]=(0,C.useState)(0),[Ft,It]=(0,C.useState)(0),[Lt,Rt]=(0,C.useState)(null),[zt,Bt]=(0,C.useState)(null),[Vt,Ht]=(0,C.useState)(0),[q,Ut]=(0,C.useState)(null),[Wt,Gt]=(0,C.useState)(()=>oe().imageStripHeight);(0,C.useEffect)(()=>{ie().then(Ut,()=>Ut(null))},[]),(0,C.useEffect)(()=>{l?bt(l):te().then(bt,()=>bt([]))},[l]),(0,C.useEffect)(()=>{ne().then(St,()=>St([])),ce().then(wt,()=>wt([]))},[]),(0,C.useEffect)(()=>{let e=!0;return _t(!0),yt(null),F(new Set),p||U(S?``:g(j)),ue(j||void 0,!1).then(t=>{e&&(ht(t),M(t.path),p||U(S?``:g(t.path)),_t(!1))},t=>{e&&(yt(t instanceof Error?t.message:String(t)),_t(!1))}),()=>{e=!1}},[j,kt,S]),(0,C.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),Mt(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),Pt(0)):b();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Kt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),qt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Mt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||cn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,C.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Kt()):(e.button===4||e.button===9)&&(e.preventDefault(),qt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let J=e=>{let t=e.trim();t.length!==0&&f(t)!==f(j)&&(R(e=>[...e,j]),B([]),Ot(`files`),M(t))},Kt=()=>{let e=L.at(-1);e!==void 0&&(R(e=>e.slice(0,-1)),B(e=>[j,...e]),M(e))},qt=()=>{let e=z[0];e!==void 0&&(B(e=>e.slice(1)),R(e=>[...e,j]),M(e))},Jt=(e,t)=>{if(e===`back`){let e=L[t];if(e===void 0)return;R(L.slice(0,t)),B([...L.slice(t+1),j,...z]),M(e);return}let n=z[t];n!==void 0&&(R([...L,j,...z.slice(0,t)]),B(z.slice(t+1)),M(n))};(0,C.useEffect)(()=>{if(i.available)return Fe(`picker.navigation`,e=>{switch(e?.direction){case`back`:Kt();break;case`forward`:qt()}})});let Y=N?.path??j,Yt=N?.parent??(j?d(j):null);(0,C.useEffect)(()=>{i.available&&Y&&i.send({type:`fs.watch`,payload:{paths:[Y],owner:`picker`}})},[Y]),(0,C.useEffect)(()=>{if(i.available&&Y)return Fe(`fs.changed`,e=>{typeof e?.path==`string`&&f(e.path)===f(Y)&&ue(Y,!1).then(e=>{ht(e);let t=new Set(e.entries.map(e=>e.fullPath));F(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0)})},[Y]);let Xt=(N?.entries??[]).filter(e=>e.isDirectory||S&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),Zt=N?{...N,entries:Xt}:null,Qt=G.open&&G.query.length>0,X=(0,C.useMemo)(()=>Qt?Xt.filter(e=>Ae(e.name,G)).map(e=>e.fullPath):[],[Qt,Xt,G]);(0,C.useEffect)(()=>{Pt(0)},[G.query,G.matchCase,G.regex,N?.path]);let Z=X.length===0?-1:Math.min(Nt,X.length-1),$t=(0,C.useMemo)(()=>({...G,currentPath:Z>=0?X[Z]:null}),[G,Z,X]),Q=q?.defaultView??oe(),en=le??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},tn=(u??Q.showImages)&&en.mode===`list`,nn=!S||k.length===0,rn=P.size===1?[...P][0]:null,an=rn!==null&&(N?.entries.find(e=>e.fullPath===rn)?.isDirectory??!1),on=!p&&nn&&(an||P.size===0&&Tt.trim().length===0),$=Tt.trim(),sn=$.length>0?We($)?$:Ue(Y,$):null,cn=()=>{if(gt||vt)return;if(p){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){ae(x(`the_file_name_is_not_valid`));return}let t=k[0]??st[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=We(e)?e+n:Ue(Y,e+n);Le([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=N?.entries.find(e=>f(e.fullPath)===f(r));Et({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=n?[...P]:[...P].slice(0,1);e.length>0?A(e):sn!==null&&$!==g(Y)?A([sn]):nn&&Y&&Se([Y])},ln=(0,C.useCallback)(e=>{F(new Set(e));let t=e.length===1&&(d(e[0])!==Y||N?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(p&&t)?U(g(e[0])):p||U(e.length===0&&!S?g(Y):``)},[Y,S,N,p]),un=e=>{e.length!==0&&(p?U(g(e[0])):A(e))},dn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):re(e)},fn=e=>{N?.entries.find(t=>t.fullPath===e)?.isDirectory?J(e):p?U(g(e)):S&&A([e])},pn=e=>U(e),mn=async e=>{let t=Lt;if(Rt(null),!t||!Y)return;let n=e===null?await Re(Y):await ze(Y,e);n.ok&&n.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&ct(`all`),At(e=>e+1),window.setTimeout(()=>{Bt(n.path),Ht(e=>e+1)},120))},hn=()=>{K(e=>({...e,open:!0})),Mt(e=>e+1)},gn=!p&&n&&P.size>1,_n=e=>{Pt(t=>X.length===0?0:(t+e+X.length)%X.length)},vn=e=>(0,w.jsxs)(et,{children:[(0,w.jsxs)(tt,{children:[(0,w.jsx)(nt,{children:x(S||p?`file_name`:`folder_3`)}),(0,w.jsx)(it,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),cn())},placeholder:gn?x(`count_items_selected`,{count:P.size}):void 0,spellCheck:!1,value:Tt}),gn&&(0,w.jsx)(rt,{children:x(`count_items_selected`,{count:P.size})}),S&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(nt,{children:x(`files_of_type`)}),(0,w.jsx)(pe,{onChange:e=>mt(e===`all`||e===`supported`?e:Number(e)),options:D.length>0?[...D.map((e,t)=>({value:String(t),label:ft(e)})),{value:`all`,label:`${x(`all_files`)} (*.*)`}]:[...T.length>0?[{value:`supported`,label:`${x(`supported_files`)} (${T.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${x(`all_files`)} (*.*)`}],value:String(O)})]})]}),(0,w.jsxs)(at,{children:[(0,w.jsx)(ot,{onClick:b,type:`button`,children:x(`cancel`)}),(0,w.jsxs)(ot,{$primary:!0,disabled:gt||vt!==null||(p?$.length===0:P.size===0&&$.length===0&&!nn),onClick:cn,type:`button`,children:[(0,w.jsx)(Ce,{size:12}),p?x(`save_as`):gn?x(`select_count_files`,{count:P.size}):x(on?`select_this_folder`:`select_this_file`)]})]}),W!==null&&(0,w.jsx)(be,{conflicts:[{source:W.path,destination:W.path,name:g(W.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:W.size,targetModified:W.modified,targetCreated:W.created,samePath:!1,suggestedName:Ge(W.path)}],defaultAction:q?.conflictDefaultAction??c().conflictDefaultAction,move:!1,onResolve:e=>{let t=W.path;Et(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ue(Y,e);Le([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=N?.entries.find(e=>f(e.fullPath)===f(t));Et({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:q?.conflictRememberChoice??c().conflictRememberChoice,subtitle:x(`an_entry_with_that_name_already_exists`),title:x(`overwrite`)}),V&&(0,w.jsx)(Me,{items:V.direction===`back`?[...L].reverse().map((e,t)=>({label:Ee(e),icon:(0,w.jsx)(_,{location:e}),tooltip:e,onSelect:()=>{H(null),Jt(`back`,L.length-1-t)}})):z.map((e,t)=>({label:Ee(e),icon:(0,w.jsx)(_,{location:e}),tooltip:e,onSelect:()=>{H(null),Jt(`forward`,t)}})),onClose:()=>H(null),x:V.x,y:V.y})]}),yn=(0,w.jsxs)(qe,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,w.jsxs)(Je,{children:[(0,w.jsxs)(Ye,{children:[(0,w.jsx)(v,{size:16}),x(p?`save_as`:S?`choose_a_file`:`choose_a_folder`)]}),(0,w.jsx)(Xe,{onClick:b,title:x(`cancel`),type:`button`,children:(0,w.jsx)(Ie,{size:12})})]}),(0,w.jsxs)(Ze,{children:[(0,w.jsx)(_e,{activeKind:Dt===`overview`?`home`:Dt===`gallery`?`gallery`:`files`,currentPath:Y,drives:xt,hiddenPanels:[`share`],hiddenViews:S?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:I.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>J(e),onOpenView:e=>{e===`home`?(F(new Set),U(S?``:g(Y)),Ot(`overview`)):e===`gallery`&&S&&(F(new Set),U(``),Ot(`gallery`))},places:I,recent:Ct,recentLimit:10}),(0,w.jsx)(Qe,{children:Dt===`overview`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ve,{drives:xt,theme:fe,historyVersion:0,homePath:I.find(e=>e.kind===`home`)?.path??``,onOpen:e=>J(e),onPick:S?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:ln,places:I,readOnly:!0,recent:Ct,recentLimit:10,visibilityVersion:0}),vn(U)]}):Dt===`gallery`?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Be,{onPick:e=>A([e]),onSelectionChange:ln,showCheckboxes:q?.showCheckboxes??c().showCheckboxes,view:{...se(),columns:[]}}),vn(U)]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)($e,{children:[(0,w.jsx)(E,{disabled:L.length===0,onClick:Kt,onContextMenu:e=>{if(L.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`back`})},title:x(`back`),type:`button`,children:(0,w.jsx)(ve,{})}),(0,w.jsx)(E,{disabled:z.length===0,onClick:qt,onContextMenu:e=>{if(z.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();H({x:t.left,y:t.bottom+4,direction:`forward`})},title:x(`forward`),type:`button`,children:(0,w.jsx)(xe,{})}),(0,w.jsx)(E,{disabled:!Yt,onClick:()=>Yt&&J(Yt),title:x(`up_one_level`),type:`button`,children:(0,w.jsx)(ke,{})}),(0,w.jsx)(Te,{onNavigate:J,path:Y}),(0,w.jsx)(E,{onClick:e=>Rt({x:e.clientX,y:e.clientY}),title:x(`new_folder_or_file`),type:`button`,children:(0,w.jsx)(y,{})}),(0,w.jsx)(E,{onClick:hn,title:x(`search`),type:`button`,children:(0,w.jsx)(ge,{})}),De.available&&(0,w.jsx)(E,{onClick:e=>De.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,w.jsx)(he,{})})]}),G.open&&(0,w.jsx)(Ne,{current:Z,focusToken:jt,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),Pt(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>_n(1),onPrevious:()=>_n(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:X.length,onSelectMatches:()=>It(e=>e+1)}),(0,w.jsx)(me,{allowBackgroundMenu:!0,confirmDelete:q?.confirmDelete??c().confirmDelete,enableShortcuts:!0,error:vt,find:$t,selectMatchesToken:Ft,imageStripHeight:Wt,loading:gt,listing:Zt,onImageStripHeight:Gt,onOpen:fn,onOpenExternally:dn,onOpenFile:fn,onSelectEntry:un,onRefresh:()=>At(e=>e+1),onSelectionChange:ln,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:q?.openOnSingleClick??c().openOnSingleClick,refreshToken:kt,pendingRename:zt,pendingRenameToken:Vt,showCheckboxes:q?.showCheckboxes??c().showCheckboxes,showDetails:!1,showImages:tn,singleSelect:!n,view:en}),vn(pn)]})})]}),Lt&&(0,w.jsx)(ye,{creationOnly:!0,directory:Y,menu:{x:Lt.x,y:Lt.y,paths:[],background:!0},onClose:()=>Rt(null),onCreateFile:S?e=>void mn(e):void 0,onCreateFolder:()=>void mn(null),shortcuts:Oe()})]});return s?yn:(0,He.createPortal)((0,w.jsx)(Ke,{onPointerDown:e=>{e.target===e.currentTarget&&b()},children:yn}),document.body)}function Ue(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function We(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ge(e){let t=g(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Ke=a.div`
    position: fixed;
    inset: 0;
    z-index: 3100;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    ${le}
`,qe=a.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:De}
    ${({$inline:e})=>e?``:u}
`,Je=a.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,Ye=a.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,Xe=a.button`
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
`,Ze=a.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,Qe=a.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    margin-left: 56px;
`,$e=a.header`
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
`,E=a.button`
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
`,et=a.footer`    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
    background: rgba(var(--bg-rgb), 0.58);
`,tt=a.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,nt=a.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,rt=a.span`
    grid-column: 1 / -1;
    color: var(--text-muted);
    font-size: 11px;
`,it=a.input`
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
`,at=a.div`
    display: flex;
    justify-content: flex-end;
    gap: 7px;
`,ot=a.button`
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
`;function D(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function st({mode:e,save:t=!1,multiple:n,extensions:a,types:te,typeIndex:ne=0,initial:c,initialName:re=``,defaultExtension:ae=``,lastExtension:se=``}){let ce=r(),le=s(),[u,ue]=(0,C.useState)(null),d=o(p(u?.themeMode)),[f,de]=(0,C.useState)({}),[g,pe]=(0,C.useState)(null),[_,me]=(0,C.useState)(null),[v,he]=(0,C.useState)(null),ge=(0,C.useRef)(0);(0,C.useEffect)(()=>{i.send({type:`app.ready`})},[]),(0,C.useEffect)(()=>(l(e=>new Promise(t=>{he({id:++ge.current,prompt:e,resolve:t})})),()=>l(null)),[]),(0,C.useEffect)(()=>{ie().then(ue,()=>void 0)},[]),(0,C.useEffect)(()=>{h(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,C.useEffect)(()=>{m(u?.timeFormat,u?.timeFormatPattern),fe(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let y=u?.defaultView??oe(),_e={mode:f.mode??y.mode,iconSize:f.iconSize??y.iconSize,gridSize:f.gridSize??y.gridSize,sort:`name`,sortDescending:!1,columns:g??y.columns??[`type`,`size`,`modified`]},ve=e=>de(t=>({...t,...e}));return(0,w.jsxs)(O,{children:[(0,w.jsxs)(ct,{children:[(0,w.jsx)(lt,{children:(0,w.jsx)(x,{size:17})}),(0,w.jsx)(k,{...le,children:ce(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,w.jsx)(S,{onChange:ve,onColumns:pe,onShowImages:me,showImages:_??y.showImages,view:_e}),(0,w.jsx)(ut,{children:(0,w.jsx)(A,{onClick:()=>i.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ce(`cancel`),type:`button`,children:(0,w.jsx)(Ie,{size:12})})})]}),(0,w.jsx)(dt,{children:(0,w.jsx)(T,{extensions:a,types:D(te),typeIndex:ne,initial:c,initialName:re,defaultExtension:ae,lastExtension:se,inline:!0,mode:e,multiple:n,onCancel:()=>i.send({type:`pick.cancel`}),onSelect:(e,t,n)=>i.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:_??y.showImages,fileView:_e,theme:d})}),v&&(0,w.jsx)(Se,{action:v.prompt.action,delaySeconds:v.prompt.delaySeconds,hits:v.prompt.hits,onCancel:()=>{v.resolve(!1),he(null)},onConfirm:()=>{v.resolve(!0),he(null)},permanent:v.prompt.permanent},v.id),(0,w.jsx)(Ee,{}),(0,w.jsx)(b,{}),(0,w.jsx)(ee,{})]})}var O=a.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    background: var(--bg-primary);
`,ct=a.header`
    display: flex;
    align-items: center;
    height: 44px;
    flex-shrink: 0;
    padding-left: 12px;
    background: rgba(var(--bg-rgb), 0.96);
    border-bottom: 1px solid var(--border-color);
    user-select: none;
    -webkit-user-select: none;
`,lt=a.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,k=a.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ut=a.div`
    display: flex;
    flex-shrink: 0;
`,A=a.button`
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
`,dt=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`;export{st as PickerWindow};