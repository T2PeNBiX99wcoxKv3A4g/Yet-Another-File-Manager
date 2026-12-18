import{Ct as e,D as t,Et as n,F as r,Gt as i,J as a,Ut as o,_ as s,a as ee,b as te,cn as ne,fn as c,gn as l,ln as u,qt as d,r as f,u as re,ut as ie,vn as ae,x as oe,xn as p,y as m}from"./panel-CZBHuY-S.js";import{E as se,J as ce,Mt as h,T as le,U as g,a as ue,b as de,k as fe,o as pe,st as me,v as he}from"./files-C0qj50CE.js";import{a as ge,n as _}from"./fonts-Dd5z8yjk.js";import{A as _e,F as ve,I as v,K as y,N as b,a as x,g as S,l as C,m as w,p as ye,r as be,u as xe,y as Se}from"./theme-ChXVtuU5.js";import{V as Ce}from"./share-BCRk5IuA.js";import{b as we,i as Te,m as Ee,y as De}from"./dialogs-BLT3kQxw.js";import{a as T,c as E,f as Oe,i as ke,l as D,n as Ae,o as je,r as Me,s as O,t as Ne,u as Pe}from"./Sidebar-44cEsJtb.js";import{a as Fe,s as Ie}from"./grouping-C5tUo3H6.js";import{l as Le,s as Re}from"./storage-CGW9M11U.js";import{i as ze,r as Be,t as Ve}from"./buttons-ChZ1jHTk.js";import{r as He,t as k}from"./dialog-BMb25CJq.js";import{n as Ue}from"./inputs-B09n5HXb.js";import{r as We}from"./PathIcon-7RMlVVMo.js";import{t as Ge}from"./FileList-C-pY1r5R.js";import{t as Ke}from"./GalleryView-C3KcXA-a.js";import{t as qe}from"./OverviewView-C4z4rWpn.js";import{s as Je}from"./viewColumns-QYDXhApS.js";import{t as A}from"./ViewMenu-Dycubjb2.js";var j=p(ae(),1),Ye=y();function Xe(e,t){let n=new Map(t.map(e=>[b(e.path),e]));return t.every(t=>e.some(e=>b(e.fullPath)===b(t.path)))?e.map(e=>{let t=n.get(b(e.fullPath));if(!t)return e;let r=t.isDirectory?e.size:t.size;return r===e.size&&e.modified===t.modified&&e.created===t.created&&e.isHidden===t.isHidden&&e.isSystem===t.isSystem?e:{...e,size:r,modified:t.modified,created:t.created,isHidden:t.isHidden,isSystem:t.isSystem}}):null}var M=u();function Ze({initial:i=``,mode:o=`folder`,multiple:s=!1,extensions:ee,types:l,typeIndex:u=0,inline:d=!1,places:f,fileView:re,showImages:ae,save:p=!1,initialName:h=``,defaultExtension:ge=``,lastExtension:_=``,theme:v,platform:y,onCancel:x,onSelect:C}){let w=ne(),ye=Oe(),be=Fe(`picker`),T=o===`file`,E=ee??[],D=l??[],Me=ge.split(/[;,|]/).map(e=>e.trim().replace(/^\*+/,``)).filter(e=>e.length>0).map(e=>(e.startsWith(`.`)?e:`.${e}`).toLowerCase()),[O,ze]=(0,j.useState)(()=>{if(D.length===0)return E.length===0?`all`:`supported`;let e=e=>e.length===0?-1:D.findIndex(t=>t.extensions.some(t=>e.includes(t.toLowerCase())));if(u>=2&&u<=D.length)return u-1;let t=e(Me);if(t>=0)return t;let n=h.lastIndexOf(`.`),r=n>0?e([h.slice(n).toLowerCase()]):-1;if(r>=0)return r;let i=e(_.length>0?[_.startsWith(`.`)?_.toLowerCase():`.${_}`.toLowerCase()]:[]);return i>=0?i:u>=1&&u<=D.length?u-1:0}),Be=typeof O==`number`?D[O]??null:null,k=typeof O==`number`?Be?.extensions??[]:O===`supported`?E:[],Ue=typeof O==`number`?O+1:0,A=(e,t=Ue)=>C(e,t,k[0]??``),Ze=e=>D.some(t=>t.extensions.some(t=>t.toLowerCase()===e)),mt=e=>{let t=e.extensions.map(e=>`*${e}`).join(`;`);return t.length===0?e.label:e.label.length===0||e.label.includes(`(*`)?e.label||t:`${e.label} (${t})`},ht=(e,t)=>{let n=t?.extensions[0]??``,r=e.lastIndexOf(`.`);return n.length===0||r<=0?e:Ze(e.slice(r).toLowerCase())?e.slice(0,r)+n:e},gt=e=>{ze(e),G(t=>ht(t,typeof e==`number`?D[e]??null:null))},[P,F]=(0,j.useState)(i),[I,L]=(0,j.useState)(null),[_t,vt]=(0,j.useState)(!0),[yt,bt]=(0,j.useState)(null),[R,z]=(0,j.useState)(()=>new Set),[xt,St]=(0,j.useState)(f??[]),[Ct,wt]=(0,j.useState)([]),[Tt,Et]=(0,j.useState)([]),[B,V]=(0,j.useState)([]),[H,U]=(0,j.useState)([]),[Dt,W]=(0,j.useState)(null),[Ot,G]=(0,j.useState)(()=>{let e=k[0]??``,t=h.lastIndexOf(`.`);return e.length===0||t<=0?h:Ze(h.slice(t).toLowerCase())?h.slice(0,t)+e:h}),[K,kt]=(0,j.useState)(null),[At,jt]=(0,j.useState)(`files`),[Mt,Nt]=(0,j.useState)(0),[q,J]=(0,j.useState)(Re),[Pt,Ft]=(0,j.useState)(0),[It,Lt]=(0,j.useState)(0),[Rt,zt]=(0,j.useState)(0),[Bt,Vt]=(0,j.useState)(null),[Ht,Ut]=(0,j.useState)(null),[Wt,Gt]=(0,j.useState)(0),[Y,Kt]=(0,j.useState)(null),[qt,Jt]=(0,j.useState)(()=>pe().imageStripHeight);(0,j.useEffect)(()=>{ce().then(Kt,()=>Kt(null))},[]),(0,j.useEffect)(()=>{f?St(f):le().then(St,()=>St([]))},[f]),(0,j.useEffect)(()=>{de().then(wt,()=>wt([])),se().then(Et,()=>Et([]))},[]),(0,j.useEffect)(()=>{let e=!0;return vt(!0),bt(null),z(new Set),p||G(T?``:S(P)),he(P||void 0,!0).then(t=>{e&&(L(t),F(t.path),p||G(T?``:S(t.path)),vt(!1))},t=>{e&&(bt(Se(t)),vt(!1))}),()=>{e=!1}},[P,Mt,T]),(0,j.useEffect)(()=>{let e=e=>{if(e.defaultPrevented)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`f`){e.preventDefault(),J(e=>({...e,open:!0})),Ft(e=>e+1);return}if(e.key===`Escape`){q.open?(J(e=>({...e,open:!1,query:``})),Lt(0)):x();return}if(e.altKey&&e.key===`ArrowLeft`){e.preventDefault(),Yt();return}if(e.altKey&&e.key===`ArrowRight`){e.preventDefault(),Xt();return}if(e.key.length===1&&e.key!==` `&&!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;e.preventDefault(),J(t=>({...t,open:!0,query:t.open?t.query+e.key:e.key})),Ft(e=>e+1);return}if(e.key!==`Enter`)return;let t=e.target;t instanceof HTMLInputElement||t instanceof HTMLSelectElement||gn()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)}),(0,j.useEffect)(()=>{let e=e=>{e.button===3||e.button===8?(e.preventDefault(),Yt()):(e.button===4||e.button===9)&&(e.preventDefault(),Xt())};return window.addEventListener(`mousedown`,e),()=>window.removeEventListener(`mousedown`,e)});let X=e=>{let t=e.trim();t.length!==0&&b(t)!==b(P)&&(V(e=>[...e,P]),U([]),jt(`files`),F(t))},Yt=()=>{let e=B.at(-1);e!==void 0&&(V(e=>e.slice(0,-1)),U(e=>[P,...e]),F(e))},Xt=()=>{let e=H[0];e!==void 0&&(U(e=>e.slice(1)),V(e=>[...e,P]),F(e))},Zt=(e,t)=>{if(e===`back`){let e=B[t];if(e===void 0)return;V(B.slice(0,t)),U([...B.slice(t+1),P,...H]),F(e);return}let n=H[t];n!==void 0&&(V([...B,P,...H.slice(0,t)]),U(H.slice(t+1)),F(n))};(0,j.useEffect)(()=>{if(c.available)return xe(`picker.navigation`,e=>{switch(e?.direction){case`back`:Yt();break;case`forward`:Xt()}})});let Z=I?.path??P,Qt=I?.parent??(P?ve(P):null),$t=(0,j.useMemo)(()=>`picker-${Math.random().toString(36).slice(2)}`,[]);(0,j.useEffect)(()=>{c.available&&Z&&c.send({type:`fs.watch`,payload:{paths:[Z],owner:$t}})},[Z,$t]),(0,j.useEffect)(()=>{if(c.available)return()=>c.send({type:`fs.watch`,payload:{paths:[],owner:$t}})},[$t]),(0,j.useEffect)(()=>{if(!c.available||!Z)return;let e=Z;return xe(`fs.measure`,t=>{typeof t?.path==`string`&&b(t.path)===b(e)&&me(e).then(({sizes:t,counts:n})=>{L(r=>r&&b(r.path)===b(e)?{...r,folderSizes:{...r.folderSizes,...t},counts:{...r.counts,...n}}:r)},()=>void 0)})},[Z]);let en=(0,j.useRef)(I);en.current=I;let tn=e=>{let t=en.current?.entries;return!t||!Xe(t,e)?!1:(L(t=>{let n=t?Xe(t.entries,e):null;return t&&n?{...t,entries:n,signature:t.signature+1}:t}),!0)};(0,j.useEffect)(()=>{if(c.available&&Z)return xe(`fs.changed`,e=>{typeof e?.path==`string`&&b(e.path)===b(Z)&&(e.entries&&e.entries.length>0&&tn(e.entries)||he(Z,!0,!1,0,void 0,void 0,!0).then(e=>{L(e);let t=new Set(e.entries.map(e=>e.fullPath));z(e=>new Set([...e].filter(e=>t.has(e))))},()=>void 0))})},[Z]);let nn=(I?.entries??[]).filter(e=>e.isDirectory||T&&(k.length===0||k.some(t=>e.name.toLowerCase().endsWith(t.toLowerCase())))),rn=I?{...I,entries:nn}:null,an=q.open&&q.query.length>0,Q=(0,j.useMemo)(()=>an?nn.filter(e=>Le(e.name,q)).map(e=>e.fullPath):[],[an,nn,q]);(0,j.useEffect)(()=>{Lt(0)},[q.query,q.matchCase,q.regex,I?.path]);let on=Q.length===0?-1:Math.min(It,Q.length-1),sn=(0,j.useMemo)(()=>({...q,currentPath:on>=0?Q[on]:null}),[q,on,Q]),cn=Y?.defaultView??pe(),ln=re??{mode:cn.mode,iconSize:cn.iconSize,gridSize:cn.gridSize,sort:`name`,sortDescending:!1,columns:cn.columns??[`type`,`size`,`modified`]},un=(ae??cn.showImages)&&ln.mode===`list`,dn=!T||k.length===0,fn=R.size===1?[...R][0]:null,pn=fn!==null&&(I?.entries.find(e=>e.fullPath===fn)?.isDirectory??!1),mn=!p&&dn&&(pn||R.size===0&&Ot.trim().length===0),$=Ot.trim(),hn=$.length>0?$e($)?$:Qe(Z,$):null,gn=()=>{if(_t||yt)return;if(p){let e=$;if(e.length===0)return;if(!_e(e,y)){Te(w(`the_file_name_is_not_valid`));return}let t=k[0]??Me[0]??``,n=t.length>0&&!/\.[^.]*$/.test(e)?t.startsWith(`.`)?t:`.${t}`:``,r=$e(e)?e+n:Qe(Z,e+n);Ee([r]).then(e=>{if(!e[0]?.exists){A([r]);return}let t=I?.entries.find(e=>b(e.fullPath)===b(r));kt({path:r,size:t?.size??0,modified:t?.modified??0,created:t?.created??0})},()=>A([r]));return}let e=s?[...R]:[...R].slice(0,1);e.length>0?A(e):hn!==null&&$!==S(Z)?A([hn]):dn&&Z&&C([Z])},_n=(0,j.useCallback)(e=>{z(new Set(e));let t=e.length===1&&(ve(e[0])!==Z||I?.entries.find(t=>t.fullPath===e[0])?.isDirectory===!0);!p&&s&&e.length>1?G(e.map(e=>`"${S(e)}"`).join(`, `)):e.length===1&&!(p&&t)?G(S(e[0])):p||G(e.length===0&&!T?S(Z):``)},[Z,T,I,s,p]),vn=e=>{e.length!==0&&(p?G(S(e[0])):A(e))},yn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):fe(e)},bn=e=>{I?.entries.find(t=>t.fullPath===e)?.isDirectory?X(e):p?G(S(e)):T&&A([e])},xn=e=>G(e),Sn=async(e,t=!1)=>{let n=Bt;if(Vt(null),!n||!Z)return;let r=e===null?await we(Z,t):await De(Z,e);r.ok&&r.path!==null&&(J(e=>({...e,open:!1,query:``})),e!==null&&ze(`all`),Nt(e=>e+1),window.setTimeout(()=>{Ut(r.path),Gt(e=>e+1)},120))},Cn=()=>{J(e=>({...e,open:!0})),Ft(e=>e+1)},wn=!p&&s&&R.size>1,Tn=e=>{Lt(t=>Q.length===0?0:(t+e+Q.length)%Q.length)},En=e=>(0,M.jsxs)(st,{children:[(0,M.jsxs)(ct,{children:[(0,M.jsx)(lt,{children:w(T||p?`file_name`:`folder_3`)}),(0,M.jsx)(ut,{onChange:t=>e(t.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),gn())},placeholder:wn?w(`count_items_selected`,{count:R.size}):void 0,readOnly:wn,spellCheck:!1,value:Ot}),T&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(lt,{children:w(`files_of_type`)}),(0,M.jsx)(Je,{onChange:e=>gt(e===`all`||e===`supported`?e:Number(e)),options:D.length>0?[...D.map((e,t)=>({value:String(t),label:mt(e)})),{value:`all`,label:`${w(`all_files`)} (*.*)`}]:[...E.length>0?[{value:`supported`,label:`${w(`supported_files`)} (${E.map(e=>`*${e}`).join(`;`)})`}]:[],{value:`all`,label:`${w(`all_files`)} (*.*)`}],value:String(O)})]})]}),(0,M.jsxs)(dt,{children:[(0,M.jsx)(ft,{onClick:x,type:`button`,children:w(`cancel`)}),(0,M.jsxs)(pt,{disabled:_t||yt!==null||(p?$.length===0:R.size===0&&$.length===0&&!dn),onClick:gn,type:`button`,children:[(0,M.jsx)(t,{size:12}),p?w(`save_as`):wn?w(`select_count_files`,{count:R.size}):w(mn?`select_this_folder`:`select_this_file`)]})]}),K!==null&&(0,M.jsx)(je,{conflicts:[{source:K.path,destination:K.path,name:S(K.path),directory:!1,sourceSize:0,sourceModified:0,sourceCreated:0,targetSize:K.size,targetModified:K.modified,targetCreated:K.created,samePath:!1,suggestedName:et(K.path)}],defaultAction:Y?.conflictDefaultAction??g().conflictDefaultAction,move:!1,onResolve:e=>{let t=K.path;kt(null);let n=e?.[0];if(n&&n.action!==`skip`){if(n.action===`rename`){let e=n.name?.trim()??``;if(e.length===0)return;let t=Qe(Z,e);Ee([t]).then(e=>{if(!e[0]?.exists){A([t]);return}let n=I?.entries.find(e=>b(e.fullPath)===b(t));kt({path:t,size:n?.size??0,modified:n?.modified??0,created:n?.created??0})},()=>A([t]))}else A([t])}},remember:Y?.conflictRememberChoice??g().conflictRememberChoice,subtitle:w(`an_entry_with_that_name_already_exists`),title:w(`overwrite`)}),Dt&&(0,M.jsx)(Ie,{items:Dt.direction===`back`?[...B].reverse().map((e,t)=>({label:ye(e),icon:(0,M.jsx)(Pe,{location:e}),tooltip:e,onSelect:()=>{W(null),Zt(`back`,B.length-1-t)}})):H.map((e,t)=>({label:ye(e),icon:(0,M.jsx)(Pe,{location:e}),tooltip:e,onSelect:()=>{W(null),Zt(`forward`,t)}})),onClose:()=>W(null),x:Dt.x,y:Dt.y})]}),Dn=(0,M.jsxs)(tt,{$inline:d,role:`dialog`,"aria-modal":!d,children:[!d&&(0,M.jsxs)(nt,{children:[(0,M.jsxs)(rt,{children:[(0,M.jsx)(a,{size:16}),w(p?`save_as`:T?`choose_a_file`:`choose_a_folder`)]}),(0,M.jsx)(Ve,{onClick:x,title:w(`cancel`),type:`button`,children:(0,M.jsx)(r,{size:12})})]}),(0,M.jsxs)(it,{children:[(0,M.jsx)(Ne,{activeKind:At===`overview`?`home`:At===`gallery`?`gallery`:`files`,currentPath:Z,drives:Ct,hiddenPanels:[`share`],hiddenViews:T?[`recycle`,`history`,`settings`]:[`recycle`,`gallery`,`history`,`settings`],homePath:xt.find(e=>e.kind===`home`)?.path??``,onNavigate:e=>X(e),onOpenView:e=>{e===`home`?(z(new Set),G(T?``:S(Z)),jt(`overview`)):e===`gallery`&&T&&(z(new Set),G(``),jt(`gallery`))},places:xt,recent:Tt,recentLimit:10}),(0,M.jsx)(at,{children:At===`overview`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(qe,{drives:Ct,theme:v,historyVersion:0,homePath:xt.find(e=>e.kind===`home`)?.path??``,onOpen:e=>X(e),onPick:T?e=>A([e]):void 0,selectCards:!0,onPlacesChanged:()=>void 0,onRecentCleared:()=>void 0,onSelectionChange:_n,places:xt,platform:y,readOnly:!0,recent:Tt,recentLimit:10,visibilityVersion:0}),En(G)]}):At===`gallery`?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Ke,{onPick:e=>A([e]),onSelectionChange:_n,platform:y,showCheckboxes:Y?.showCheckboxes??g().showCheckboxes,view:{...ue(),columns:[]}}),En(G)]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(ot,{children:[(0,M.jsx)(N,{disabled:B.length===0,onClick:Yt,onContextMenu:e=>{if(B.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();W({x:t.left,y:t.bottom+4,direction:`back`})},title:w(`back`),type:`button`,children:(0,M.jsx)(m,{})}),(0,M.jsx)(N,{disabled:H.length===0,onClick:Xt,onContextMenu:e=>{if(H.length===0)return;e.preventDefault();let t=e.currentTarget.getBoundingClientRect();W({x:t.left,y:t.bottom+4,direction:`forward`})},title:w(`forward`),type:`button`,children:(0,M.jsx)(te,{})}),(0,M.jsx)(N,{disabled:!Qt,onClick:()=>Qt&&X(Qt),title:w(`up_one_level`),type:`button`,children:(0,M.jsx)(oe,{})}),(0,M.jsx)(Ae,{onNavigate:X,path:Z}),(0,M.jsx)(N,{onClick:e=>Vt({x:e.clientX,y:e.clientY}),title:w(`new_folder_or_file`),type:`button`,children:(0,M.jsx)(e,{})}),(0,M.jsx)(N,{onClick:Cn,title:w(`search`),type:`button`,children:(0,M.jsx)(n,{})}),be.available&&(0,M.jsx)(N,{onClick:e=>be.open(e.clientX,e.clientY),title:w(`selection_menu`),type:`button`,children:(0,M.jsx)(ie,{})})]}),q.open&&(0,M.jsx)(ke,{current:on,focusToken:Pt,matchCase:q.matchCase,mode:q.mode,onClose:()=>{J(e=>({...e,open:!1,query:``})),Lt(0)},onMatchCase:()=>J(e=>({...e,matchCase:!e.matchCase})),onMode:()=>J(e=>({...e,mode:e.mode===`dim`?`hide`:`dim`})),onNext:()=>Tn(1),onPrevious:()=>Tn(-1),onQuery:e=>J(t=>({...t,query:e})),onRegex:()=>J(e=>({...e,regex:!e.regex})),query:q.query,regex:q.regex,total:Q.length,onSelectMatches:()=>zt(e=>e+1)}),(0,M.jsx)(Ge,{allowBackgroundMenu:!0,confirmDelete:Y?.confirmDelete??g().confirmDelete,enableShortcuts:!0,error:yt,find:sn,selectMatchesToken:Rt,imageStripHeight:qt,loading:_t,listing:rn,onImageStripHeight:Jt,onOpen:bn,onOpenExternally:yn,onOpenFile:bn,onSelectEntry:vn,onRefresh:()=>Nt(e=>e+1),onSelectionChange:_n,platform:y,selectionMenuId:`picker`,onSort:()=>void 0,openOnSingleClick:Y?.openOnSingleClick??g().openOnSingleClick,refreshToken:Mt,pendingRename:Ht,pendingRenameToken:Wt,showCheckboxes:Y?.showCheckboxes??g().showCheckboxes,showDetails:!1,showImages:un,singleSelect:!s,view:ln}),En(xn)]})})]}),Bt&&(0,M.jsx)(We,{creationOnly:!0,directory:Z,menu:{x:Bt.x,y:Bt.y,paths:[],background:!0},onClose:()=>Vt(null),onCreateFile:T?e=>void Sn(e):void 0,onCreateFolder:e=>void Sn(null,e),platform:y,shortcuts:Ce()})]});return d?Dn:(0,Ye.createPortal)((0,M.jsx)(He,{$zIndex:3100,onPointerDown:e=>{e.target===e.currentTarget&&x()},children:Dn}),document.body)}function Qe(e,t){let n=v(e);return e.endsWith(n)?e+t:e+n+t}function $e(e){return/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith(`\\\\`)||e.startsWith(`/`)}function et(e){let t=S(e),n=t.lastIndexOf(`.`);return n>0?`${t.slice(0,n)} (1)${t.slice(n)}`:`${t} (1)`}var tt=l.div`
    display: flex;
    flex-direction: column;
    width: ${({$inline:e})=>e?`100%`:`min(1040px, 100%)`};
    height: ${({$inline:e})=>e?`100%`:`min(720px, 90vh)`};
    overflow: hidden;
    ${({$inline:e})=>e?``:f}
    ${({$inline:e})=>e?``:re}
`,nt=l.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
`,rt=l.span`
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;

    svg {
        color: var(--text-muted);
    }
`,it=l.div`
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
`,at=l.div`
    position: relative;
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* Match the main window: the floating rail sits 8px from the edge and is 52px wide. */
    margin-left: 68px;
`,ot=l.header`
    display: flex;
    align-items: center;
    gap: 7px;
    margin: 8px 10px;
    padding: 8px 10px;
    ${ee}
`,N=l.button`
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
`,st=l.footer`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 8px 10px 10px;
    padding: 10px 12px;
    ${f}
`,ct=l.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 8px 10px;

    > button {
        justify-self: stretch;
    }
`,lt=l.span`
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 12px;
`,ut=l(Ue)`
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-md);
    font-size: 12px;
`,dt=l(k)`
    gap: 7px;
`,ft=l(Be)`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    font-size: 11px;

    &:disabled {
        opacity: 0.4;
    }
`,pt=l(ze)`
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
`,mt=30,ht=(e,t)=>Math.abs(e.left-t.left)<.5&&Math.abs(e.top-t.top)<.5&&Math.abs(e.width-t.width)<.5&&Math.abs(e.height-t.height)<.5;function gt(){let[e,t]=(0,j.useState)(null),n=C();return(0,j.useEffect)(()=>{if(!n||!c.available)return;let e=0,r=!1,i=!1,a=0,o=()=>{i||r||(r=!0,c.request(`window.backdrop`).then(e=>{if(r=!1,i)return;if(!e){i=!0,t(null);return}let n=Math.max(1,e.picker.width),a=Math.max(1,e.picker.height),o=window.outerWidth/n,s=window.outerHeight/a,ee=window.outerWidth-window.innerWidth,te=window.outerHeight-window.innerHeight,ne={left:(e.main.left-e.picker.left)*o,top:(e.main.top-e.picker.top)*s,width:e.main.width*o-ee,height:e.main.height*s-te};t(e=>e&&ht(e,ne)?e:ne)}).catch(()=>{r=!1}))},s=t=>{e=requestAnimationFrame(s),t-a<mt||(a=t,o())};return o(),e=requestAnimationFrame(s),()=>{i=!0,cancelAnimationFrame(e)}},[n]),e}function P(e){if(!e)return[];let t=e=>{let t=e.trim().replace(/^\*+/,``);return t.length===0?``:t.startsWith(`.`)?t:`.${t}`};try{let n=JSON.parse(e);return Array.isArray(n)?n.flatMap(e=>{if(typeof e!=`object`||!e)return[];let n=e,r=Array.isArray(n.extensions)?n.extensions.filter(e=>typeof e==`string`).map(t).filter((e,t,n)=>e.length>0&&n.indexOf(e)===t):[];return[{label:typeof n.label==`string`?n.label:``,extensions:r}]}):[]}catch{return[]}}function F({mode:e,save:t=!1,multiple:n,extensions:a,types:ee,typeIndex:te=0,initial:l,initialName:u=``,defaultExtension:f=``,lastExtension:re=``}){let ie=ne(),ae=d(),oe=Me(),p=gt(),[m,se]=(0,j.useState)(null),[le,g]=(0,j.useState)(void 0),ue=o(x(m?.themeMode)),[de,fe]=(0,j.useState)({}),[me,he]=(0,j.useState)(null),[_e,ve]=(0,j.useState)(null),[v,y]=(0,j.useState)(null),b=(0,j.useRef)(0);(0,j.useEffect)(()=>{c.send({type:`app.ready`})},[]),(0,j.useEffect)(()=>(h(e=>new Promise(t=>{y({id:++b.current,prompt:e,resolve:t})})),()=>h(null)),[]),(0,j.useEffect)(()=>{ce().then(se,()=>void 0),ge().then(e=>g(e.platform),()=>void 0)},[]),(0,j.useEffect)(()=>{be(m?.accentColor,m?.secondaryColor,ue)},[m?.accentColor,m?.secondaryColor,ue]),(0,j.useEffect)(()=>{_(m?.fonts)},[m?.fonts]),(0,j.useEffect)(()=>(document.documentElement.classList.toggle(`has-wallpaper`,!!m?.backgroundSource),()=>document.documentElement.classList.remove(`has-wallpaper`)),[m?.backgroundSource]),(0,j.useEffect)(()=>{w(m?.timeFormat,m?.timeFormatPattern),ye(m?.relativeTime,m?.relativeTimeWindowMinutes)},[m?.timeFormat,m?.timeFormatPattern,m?.relativeTime,m?.relativeTimeWindowMinutes]);let S=m?.defaultView??pe(),C={mode:de.mode??S.mode,iconSize:de.iconSize??S.iconSize,gridSize:de.gridSize??S.gridSize,sort:`name`,sortDescending:!1,columns:me??S.columns??[`type`,`size`,`modified`]},xe=e=>fe(t=>({...t,...e}));return(0,M.jsxs)(I,{$rounded:oe,children:[(0,M.jsx)(D,{bounds:p,settings:m,theme:ue}),(0,M.jsxs)(L,{children:[(0,M.jsx)(_t,{children:(0,M.jsx)(s,{size:17})}),(0,M.jsx)(vt,{...ae,children:ie(t?`save_as`:e===`file`?`choose_a_file`:`choose_a_folder`)}),(0,M.jsx)(A,{defaults:pe(),onChange:xe,onColumns:he,onShowImages:ve,showImages:_e??S.showImages,view:C}),(0,M.jsx)(yt,{children:(0,M.jsx)(bt,{onClick:()=>c.send({type:`pick.cancel`}),onMouseDown:e=>e.stopPropagation(),title:ie(`cancel`),type:`button`,children:(0,M.jsx)(r,{size:12})})})]}),(0,M.jsx)(R,{children:(0,M.jsx)(Ze,{extensions:a,types:P(ee),typeIndex:te,initial:l,initialName:u,defaultExtension:f,lastExtension:re,inline:!0,mode:e,multiple:n,platform:le,onCancel:()=>c.send({type:`pick.cancel`}),onSelect:(e,t,n)=>c.send({type:`pick.submit`,payload:{paths:e,type:t,extension:n}}),save:t,showImages:_e??S.showImages,fileView:C,theme:ue})}),v&&(0,M.jsx)(E,{action:v.prompt.action,delaySeconds:v.prompt.delaySeconds,hits:v.prompt.hits,onCancel:()=>{v.resolve(!1),y(null)},onConfirm:()=>{v.resolve(!0),y(null)},permanent:v.prompt.permanent},v.id),(0,M.jsx)(O,{}),(0,M.jsx)(T,{}),(0,M.jsx)(i,{})]})}var I=l.div`
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0;
    isolation: isolate;
    overflow: hidden;
    background: var(--bg-primary);
    border-radius: ${({$rounded:e})=>e?`12px`:`0`};
    box-shadow: ${({$rounded:e})=>e?`inset 0 0 0 1px var(--border-color), 0 24px 70px rgba(0, 0, 0, 0.38)`:`none`};
`,L=l.header`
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
`,_t=l.span`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    box-shadow: 0 0 18px rgba(var(--accent-rgb), 0.12);
`,vt=l.span`
    flex: 1;
    min-width: 0;
    margin-left: 10px;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
`,yt=l.div`
    display: flex;
    flex-shrink: 0;
`,bt=l.button`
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
`,R=l.div`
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
`;export{F as PickerWindow};