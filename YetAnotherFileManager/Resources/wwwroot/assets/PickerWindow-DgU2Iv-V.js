import{A as e,C as t,N as n,S as r,T as i,g as ee,k as a,m as o,y as s}from"./dist-Ct-XC0S-.js";import{C as te,D as ne,O as re,W as c,Y as ie,f as ae,j as oe,n as l,o as se,p as ce,vt as le,x as u}from"./ConfirmDialog-Dai1wQMM.js";import{C as ue,S as d,a as f,c as p,k as m,r as h,s as de,u as g}from"./theme-C8KR5QIf.js";import{$ as fe,C as pe,Et as me,It as he,Kt as _,O as ge,Q as _e,T as v,Wt as ve,c as ye,d as y,dt as be,et as xe,f as Se,ft as Ce,gn as we,h as Te,hn as Ee,ht as De,l as Oe,lt as b,m as ke,mn as Ae,nt as je,o as Me,on as Ne,pt as Pe,rn as Fe,tn as Ie,tt as x,u as Le,w as Re,yt as ze}from"./main-TVDvaD8-.js";import{t as Be}from"./GalleryView-DgOX0B0g.js";import{t as Ve}from"./OverviewView-xM47N8O6.js";var S=n(e(),1),He=m(),C=t();function w({initial:e=``,mode:t=`folder`,multiple:n=!1,extensions:ee,types:a,typeIndex:o=0,inline:s=!1,places:l,fileView:se,showImages:le,save:f=!1,initialName:p=``,defaultExtension:m=``,lastExtension:h=``,theme:de,onCancel:y,onSelect:Te}){let b=r(),ke=Re(),Me=ge(`picker`),x=t===`file`,w=ee??[],E=a??[],st=m.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[D,ct]=(0,S.useState)(()=>{if(E.length===0)return w.length===0?`all`:`supported`;let e=e=>e.length===0?-1:E.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(o>=2&&o<=E.length)return o-1;let t=e(st);if(t>=0)return t;let n=p.lastIndexOf(`.`),r=n>0?e([p.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(h.length>0?[h.startsWith(`.`)?h.toLowerCase():`.${h}`.toLowerCase()]:[]);return i>=0?i:o>=1&&o<=E.length?o-1:0}),lt=typeof D==`number`?E[D]??null:null,O=typeof D==`number`?lt?.extensions??[]:D===`supported`?w:[],ut=typeof D==`number`?D+1:0,k=(e,t=ut)=>Te(e,t,O[0]??``),dt=e=>E.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),ft=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},pt=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:dt(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},mt=e=>{ct(e),H(t=>pt(t,typeof e==`number`?E[e]??null:null))},[A,j]=(0,S.useState)(e),[M,ht]=(0,S.useState)(null),[gt,_t]=(0,S.useState)(!0),[vt,yt]=(0,S.useState)(null),[N,P]=(0,S.useState)(()=>new Set),[F,bt]=(0,S.useState)(l??[]),[xt,St]=(0,S.useState)([]),[Ct,wt]=(0,S.useState)([]),[I,L]=(0,S.useState)([]),[R,z]=(0,S.useState)([]),[B,V]=(0,S.useState)(null),[Tt,H]=(0,S.useState)(()=>{let e=O[0]??``,t=p.lastIndexOf(`.`);return e.length===0||t<=0?p:dt(p.slice(t).toLowerCase())?p.slice(0,t)+e:p}),[U,Et]=(0,S.useState)(null),[W,Dt]=(0,S.useState)(`files`),[Ot,kt]=(0,S.useState)(0),[G,K]=(0,S.useState)(Ie),[At,jt]=(0,S.useState)(0),[Mt,q]=(0,S.useState)(0),[Nt,Pt]=(0,S.useState)(0),[Ft,It]=(0,S.useState)(null),[Lt,Rt]=(0,S.useState)(null),[zt,Bt]=(0,S.useState)(0),[J,Vt]=(0,S.useState)(null),[Ht,Ut]=(0,S.useState)(()=>ce().imageStripHeight);(0,S.useEffect)(()=>{ie().then(Vt,()=>Vt(null))},[]),(0,S.useEffect)(()=>{l?bt(l):ne().then(bt,()=>bt([]))},[l]),(0,S.useEffect)(()=>{te().then(St,()=>St([])),re().then(wt,()=>wt([]))},[]),(0,S.useEffect)(()=>{let e=!0;return _t(!0),yt(null),P(new Set),f||H(x?``:g(A)),u(A||void 0,!1).then(t=>{e&&(ht(t),j(t.path),f||H(x?``:g(t.path)),_t(!1))},t=>{e&&(yt(t instanceof Error?t.message:String(t)),_t(!1))}),()=>{e=!1}},[A,Ot,x]),(0,S.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),K(e=>({...e,open:!0})),jt(e=>e+1);return}if(e.key===`Escape`){G.open?(K(e=>({...e,open:!1,query:``})),q(0)):y();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Wt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Gt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),K(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),jt(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||sn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,S.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Wt()):(e.button===4||e.button===9)&&(e.preventDefault(),Gt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let Y=e=>{let t=e.trim();t.length!==0&&d(t)!==d(A)&&(L(e=>[...e,A]),z([]),Dt(`files`),j(t))},Wt=()=>{let e=I.at(-1);e!==void 0&&(L(e=>e.slice(0,-1)),z(e=>[A,...e]),j(e))},Gt=()=>{let e=R[0];e!==void 0&&(z(e=>e.slice(1)),L(e=>[...e,A]),j(e))},Kt=(e,t)=>{if(e===`back`){let e=I[t];if(e===void 0)return;L(I.slice(0,t)),z([...I.slice(t+1),A,...R]),j(e);return}let n=R[t];n!==void 0&&(L([...I,A,...R.slice(0,t)]),z(R.slice(t+1)),j(n))};(0,S.useEffect)(()=>{if(i.available)return i.on(e=>{let t=e;if(t.type===`picker.navigation`)switch(t.data?.direction){case`back`:Wt();break;case`forward`:Gt()}})});let X=M?.path??A,qt=M?.parent??(A?ue(A):null);(0,S.useEffect)(()=>{i.available&&X&&i.send({type:`fs.watch`,payload:{paths:[X],owner:`picker`}})},[X]),(0,S.useEffect)(()=>{if(i.available&&X)return i.on(e=>{let t=e;t.type===`fs.changed`&&typeof t.data?.path==`string`&&d(t.data.path)===d(X)&&u(X,!1).then(e=>{ht(e);let t=new Set(e.entries.map(e=>e.fullPath));P(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0)})},[X]);let Jt=(M?.entries??[]).filter(e=>e.isDirectory||x&&(O.length===0||O.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),Yt=M?{...M,entries:Jt}:null,Xt=G.open&&G.query.length>0,Z=(0,S.useMemo)(()=>Xt?Jt.filter(e=>Fe(e.name,G)).map(e=>e.fullPath):[],[Xt,Jt,G]);(0,S.useEffect)(()=>{q(0)},[G.query,G.matchCase,G.regex,M?.path]);let Zt=Z.length===0?-1:Math.min(Mt,Z.length-1),Qt=(0,S.useMemo)(()=>({...G,currentPath:Zt>=0?Z[Zt]:null}),[G,Zt,Z]),Q=J?.defaultView??ce(),$t=se??{mode:Q.mode,iconSize:Q.iconSize,gridSize:Q.gridSize,sort:`name`,sortDescending:!1,columns:Q.columns??[`type`,`size`,`modified`]},en=(le??Q.showImages)&&$t.mode===`list`,tn=!x||O.length===0,nn=N.size===1?[...N][0]:null,rn=nn!==null&&(M?.entries.find(e=>e.fullPath===nn)?.isDirectory??!1),an=!f&&tn&&(rn||N.size===0&&Tt.trim().length===0),$=Tt.trim(),on=$.length>0?We($)?$:Ue(X,$):null,sn=()=>{if(gt||vt)return;if(f){let e=$;if(e.length===0)return;if(e===`.`||e===`..`||/[<>:"/\\|?*\u0000-\u001F]/.test(e)){je(b(`the_file_name_is_not_valid`));return}let t=O[0]??st[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=We(e)?e+n:Ue(X,e+n);Ae([r]).then(e=>{if(!e[0]?.exists){k([r]);return}let t=M?.entries.find(e=>d(e.fullPath)===d(r));Et({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>k([r]));return}let e=n?[...N]:[...N].slice(0,1);e.length>0?k(e):on!==null&&$!==g(X)?k([on]):tn&&X&&Te([X])},cn=(0,S.useCallback)(e=>{P(new Set(e));let t=e.length===1&&(ue(e[0])!==X||M?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);e.length===1&&!(f&&t)?H(g(e[0])):f||H(e.length===0&&!x?g(X):``)},[X,x,M,f]),ln=e=>{e.length!==0&&(f?H(g(e[0])):k(e))},un=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):oe(e)},dn=e=>{M?.entries.find(t=>t.fullPath===e)?.isDirectory?Y(e):f?H(g(e)):x&&k([e])},fn=e=>H(e),pn=async e=>{let t=Ft;if(It(null),!t||!X)return;let n=e===null?await we(X):await Ee(X,e);n.ok&&n.path!==null&&(K(e=>({...e,open:!1,query:``})),e!==null&&ct(`all`),kt(e=>e+1),window.setTimeout(()=>{Rt(n.path),Bt(e=>e+1)},120))},mn=()=>{K(e=>({...e,open:!0})),jt(e=>e+1)},hn=!f&&n&&N.size>1,gn=e=>{q(t=>Z.length===0?0:(t+e+Z.length)%Z.length)},_n=e=>(0,C.jsxs)(et,{children:[(0,C.jsxs)(tt,{children:[(0,C.jsx)(nt,{children:b(x||f?`file_name`:`folder_3`)}),(0,C.jsx)(it,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),sn())},placeholder:hn?b(`count_items_selected`,{count:N.size}):void 0,spellCheck:!1,value:Tt}),hn&&(0,C.jsx)(rt,{children:b(`count_items_selected`,{count:N.size})}),x&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(nt,{children:b(`files_of_type`)}),(0,C.jsx)(_e,{onChange:e=>mt(e===`all`||e===`supported`?e:Number(e)),options:E.length>0?[...E.map((e,t)=>({value:String(t),label:ft(e)})),{value:`all`,label:`${b(`all_files`)} (*.*)`}]:[...w.length>0?[{value:`supported`,label:`${b(`supported_files`)} (${w.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${b(`all_files`)} (*.*)`}],value:String(D)})]})]}),(0,C.jsxs)(at,{children:[(0,C.jsx)(ot,{onClick:y,type:`button`,children:b(`cancel`)}),(0,C.jsxs)(ot,{$primary:!0,disabled:gt||vt!==null||(f?$.length===0:N.size===0&&$.length===0&&!tn),onClick:sn,type:`button`,children:[(0,C.jsx)(De,{size:12}),f?b(`save_as`):hn?b(`select_count_files`,{count:N.size}):b(an?`select_this_folder`:`select_this_file`)]})]}),U!==null&&(0,C.jsx)(Se,{conflicts:[{source:U.path,destination:U.path,name:g(U.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:U.size,targetModified:U.modified,targetCreated:U.created,samePath:!1,suggestedName:Ge(U.path)}],defaultAction:J?.conflictDefaultAction??c().conflictDefaultAction,move:!1,onResolve:e=>{let t=U.path;Et(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Ue(X,e);Ae([t]).then(e=>{if(!e[0]?.exists){k([t]);return}let n=M?.entries.find(e=>d(e.fullPath)===d(t));Et({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>k([t]))}else k([t])}},remember:J?.conflictRememberChoice??c().conflictRememberChoice,subtitle:b(`an_entry_with_that_name_already_exists`),title:b(`overwrite`)}),B&&(0,C.jsx)(xe,{items:B.direction===`back`?[...I].reverse().map((e,t)=>({label:ke(e),icon:(0,C.jsx)(pe,{location:e}),tooltip:e,onSelect:()=>{V(null),Kt(`back`,I.length-1-t)}})):R.map((e,t)=>({label:ke(e),icon:(0,C.jsx)(pe,{location:e}),tooltip:e,onSelect:()=>{V(null),Kt(`forward`,t)}})),onClose:()=>V(null),x:B.x,y:B.y})]}),vn=(0,C.jsxs)(qe,{$inline:s,role:`dialog`,"aria-modal":!s,children:[!s&&(0,C.jsxs)(Je,{children:[(0,C.jsxs)(Ye,{children:[(0,C.jsx)(me,{size:16}),b(f?`save_as`:x?`choose_a_file`:`choose_a_folder`)]}),(0,C.jsx)(Xe,{onClick:y,title:b(`cancel`),type:`button`,children:(0,C.jsx)(ze,{size:12})})]}),(0,C.jsxs)(Ze,{children:[(0,C.jsx)(ye,{activeKind:W===`overview`?`home`:W===`gallery`?`gallery`:`files`,currentPath:X,drives:xt,hiddenPanels:[`share`],hiddenViews:x?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:F.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>Y(e),onOpenView:e=>{e===`home`?(P(new Set),H(x?``:g(X)),Dt(`overview`)):e===`gallery`&&x&&(P(new Set),H(``),Dt(`gallery`))},places:F,recent:Ct,recentLimit:10}),(0,C.jsx)(Qe,{children:W===`overview`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ve,{drives:xt,theme:de,historyVersion:0,homePath:F.find(e=>e.kind===`home`)?.path??``,onOpen:e=>Y(e),onPick:x?e=>k([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:cn,places:F,readOnly:!0,recent:Ct,recentLimit:10,visibilityVersion:0}),_n(H)]}):W===`gallery`?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Be,{onPick:e=>k([e]),onSelectionChange:cn,showCheckboxes:J?.showCheckboxes??c().showCheckboxes,view:{...ae(),columns:[]}}),_n(H)]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)($e,{children:[(0,C.jsx)(T,{disabled:I.length===0,onClick:Wt,onContextMenu:e=>{if(I.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`back`})},title:b(`back`),type:`button`,children:(0,C.jsx)(be,{})}),(0,C.jsx)(T,{disabled:R.length===0,onClick:Gt,onContextMenu:e=>{if(R.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();V({x:t.left,y:t.bottom+4,direction:`forward`})},title:b(`forward`),type:`button`,children:(0,C.jsx)(Ce,{})}),(0,C.jsx)(T,{disabled:!qt,onClick:()=>qt&&Y(qt),title:b(`up_one_level`),type:`button`,children:(0,C.jsx)(Pe,{})}),(0,C.jsx)(Oe,{onNavigate:Y,path:X}),(0,C.jsx)(T,{onClick:e=>It({x:e.clientX,y:e.clientY}),title:b(`new_folder_or_file`),type:`button`,children:(0,C.jsx)(ve,{})}),(0,C.jsx)(T,{onClick:mn,title:b(`search`),type:`button`,children:(0,C.jsx)(_,{})}),Me.available&&(0,C.jsx)(T,{onClick:e=>Me.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,C.jsx)(he,{})})]}),G.open&&(0,C.jsx)(Le,{current:Zt,focusToken:At,matchCase:G.matchCase,mode:G.mode,onClose:()=>{K(e=>({...e,open:!1,query:``})),q(0)},onMatchCase:()=>K(e=>({...e,matchCase:!e.matchCase})),onMode:()=>K(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>gn(1),onPrevious:()=>gn(-1),onQuery:e=>K(t=>({...t,query:e})),onRegex:()=>K(e=>({...e,regex:!e.regex})),query:G.query,regex:G.regex,total:Z.length,onSelectMatches:()=>Pt(e=>e+1)}),(0,C.jsx)(v,{allowBackgroundMenu:!0,confirmDelete:J?.confirmDelete??c().confirmDelete,enableShortcuts:!0,error:vt,find:Qt,selectMatchesToken:Nt,imageStripHeight:Ht,loading:gt,listing:Yt,onImageStripHeight:Ut,onOpen:dn,onOpenExternally:un,onOpenFile:dn,onSelectEntry:ln,onRefresh:()=>kt(e=>e+1),onSelectionChange:cn,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:J?.openOnSingleClick??c().openOnSingleClick,refreshToken:Ot,pendingRename:Lt,pendingRenameToken:zt,showCheckboxes:J?.showCheckboxes??c().showCheckboxes,showDetails:!1,showImages:en,singleSelect:!n,view:$t}),_n(fn)]})})]}),Ft&&(0,C.jsx)(fe,{creationOnly:!0,directory:X,menu:{x:Ft.x,y:Ft.y,paths:[],background:!0},onClose:()=>It(null),onCreateFile:x?e=>void pn(e):void 0,onCreateFolder:()=>void pn(null),shortcuts:Ne()})]});return s?vn:(0,He.createPortal)((0,C.jsx)(Ke,{onPointerDown:e=>{e.target===e.currentTarget&&y()},children:vn}),document.body)}function Ue(e,t){let n=e.includes(`\\`)?`\\`:`/`;return e.endsWith(n)?e+t:e+n+t}function We(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function Ge(e){let t=g(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var Ke=a.div`
    position: fixed;
    inset: 0;
    z-index: 3100;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(var(--bg-rgb), 0.72);
    ${l}
`,qe=a.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:x}
    ${({$inline:e})=>e?``:se}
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
`,T=a.button`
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
`;function E(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function st({mode:e,save:t=!1,multiple:n,extensions:a,types:te,typeIndex:ne=0,initial:re,initialName:c=``,defaultExtension:ae=``,lastExtension:oe=``}){let l=r(),se=s(),[u,ue]=(0,S.useState)(null),d=o(f(u?.themeMode)),[m,g]=(0,S.useState)({}),[fe,pe]=(0,S.useState)(null),[me,he]=(0,S.useState)(null),[_,ge]=(0,S.useState)(null),_e=(0,S.useRef)(0);(0,S.useEffect)(()=>{i.send({type:`app.ready`})},[]),(0,S.useEffect)(()=>(le(e=>new Promise(t=>{ge({id:++_e.current,prompt:e,resolve:t})})),()=>le(null)),[]),(0,S.useEffect)(()=>{ie().then(ue,()=>void 0)},[]),(0,S.useEffect)(()=>{h(u?.accentColor,u?.secondaryColor,d)},[u?.accentColor,u?.secondaryColor,d]),(0,S.useEffect)(()=>{p(u?.timeFormat,u?.timeFormatPattern),de(u?.relativeTime,u?.relativeTimeWindowMinutes)},[u?.timeFormat,u?.timeFormatPattern,u?.relativeTime,u?.relativeTimeWindowMinutes]);let v=u?.defaultView??ce(),ve={mode:m.mode??v.mode,iconSize:m.iconSize??v.iconSize,gridSize:m.gridSize??v.gridSize,sort:`name`,sortDescending:!1,columns:fe??v.columns??[`type`,`size`,`modified`]},ye=e=>g(t=>({...t,...e}));return(0,C.jsxs)(D,{children:[(0,C.jsxs)(ct,{children:[(0,C.jsx)(lt,{children:(0,C.jsx)(b,{size:17})}),(0,C.jsx)(O,{...se,children:l(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,C.jsx)(Me,{onChange:ye,onColumns:pe,onShowImages:he,showImages:me??v.showImages,view:ve}),(0,C.jsx)(ut,{children:(0,C.jsx)(k,{onClick:()=>i.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:l(`cancel`),type:`button`,children:(0,C.jsx)(ze,{size:12})})})]}),(0,C.jsx)(dt,{children:(0,C.jsx)(w,{extensions:a,types:E(te),typeIndex:ne,initial:re,initialName:c,defaultExtension:ae,lastExtension:oe,inline:!0,mode:e,multiple:n,onCancel:()=>i.send({type:`pick.cancel`}),onSelect:(e,t,n)=>i.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:me??v.showImages,fileView:ve,theme:d})}),_&&(0,C.jsx)(Te,{action:_.prompt.action,delaySeconds:_.prompt.delaySeconds,hits:_.prompt.hits,onCancel:()=>{_.resolve(!1),ge(null)},onConfirm:()=>{_.resolve(!0),ge(null)},permanent:_.prompt.permanent},_.id),(0,C.jsx)(ke,{}),(0,C.jsx)(y,{}),(0,C.jsx)(ee,{})]})}var D=a.div`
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
`,O=a.span`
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
`,k=a.button`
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