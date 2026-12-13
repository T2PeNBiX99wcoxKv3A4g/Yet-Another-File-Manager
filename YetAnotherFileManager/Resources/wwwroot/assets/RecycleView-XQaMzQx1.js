import{A as e,C as t,E as n,P as r,S as i,j as a}from"./dist-CYaT4qoF.js";import{h as o,k as s,p as c,w as l}from"./theme-DZeTjFF1.js";import{B as u,F as ee,L as te,M as ne,O as re,W as ie,_ as ae,_t as d,f as oe,pt as se,t as ce,v as le}from"./ConfirmDialog-C2qsyCJa.js";import{$ as f,Et as ue,Gt as de,Ht as fe,Lt as pe,O as me,Pt as p,Sn as m,Tn as he,Tt as ge,Ut as _e,Wt as ve,_t as ye,at as be,bn as xe,ct as Se,dt as Ce,en as we,et as Te,ft as Ee,gn as De,gt as Oe,hn as ke,ht as Ae,it as je,k as Me,lt as Ne,mt as Pe,n as h,nt as Fe,ot as g,pt as _,qt as Ie,r as Le,rt as Re,st as ze,tn as Be,tt as Ve,ut as He,vt as v,xn as Ue,xt as We}from"./main-DfUnwqdH.js";import{t as Ge}from"./textSearch-DNxQBUJZ.js";var Ke=s(),y=r(a()),b=t(),qe=e=>(0,b.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,b.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,b.jsx)(`path`,{d:`M4 4v6h6`})]}),Je=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},{id:`image`,label:`images`,match:e=>m(e.name)===`image`},{id:`video`,label:`videos`,match:e=>m(e.name)===`video`},{id:`files`,label:`other_files`,match:()=>!0}],Ye=xe.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&m(t.name)===e}));function Xe(e,t){let n=t.map(e=>({id:e.id,label:e.label,entries:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].entries.push(r)}return n.filter(e=>e.entries.length>0)}var x=38,Ze=190,Qe=120;function $e({onOpenLocation:e,find:t,columns:r,mode:a,gridSize:s,showPreview:d,imageStripHeight:se,onImageStripHeight:m,onSearchMatches:ve,selectMatchesToken:xe,onShowDetails:Ee,onPreviewChange:Oe,platform:Ae,toolbarSlot:Pe,onStatusChange:_}){let v=i(),$e=Me(`recycle`),nt=Ae===`windows`,[T,mt]=(0,y.useState)([]),[Tt,Et]=(0,y.useState)([]),[Dt,Ot]=(0,y.useState)(!1),[kt,E]=(0,y.useState)(null),[At,jt]=(0,y.useState)(!0),[D,O]=(0,y.useState)(!1),[Mt,Nt]=(0,y.useState)(null),[k,Pt]=(0,y.useState)(!1),[A,j]=(0,y.useState)(()=>new Set),[Ft,It]=(0,y.useState)(null),[M,Lt]=(0,y.useState)(()=>{let e=ge(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Rt,N]=(0,y.useState)(null),[P,F]=(0,y.useState)(null),[zt,Bt]=(0,y.useState)(0),[Vt,Ht]=(0,y.useState)(600),[Ut,Wt]=(0,y.useState)(se),I=(0,y.useRef)(null),Gt=(0,y.useRef)(null),Kt=(0,y.useRef)(null),qt=(0,y.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...r.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...r.includes(`deleted`)?[`150px`]:[],...r.includes(`size`)?[`90px`]:[],...r.includes(`type`)?[`80px`]:[],`58px`].join(` `),[r]),Jt=e=>{I.current={y:e.clientY,height:Ut},e.currentTarget.setPointerCapture(e.pointerId)},Yt=e=>{let t=I.current;if(!t)return;let n=Math.max(Qe,Math.round(window.innerHeight*.7));Wt(Math.min(n,Math.max(Qe,t.height+t.y-e.clientY)))},Xt=e=>{I.current&&(I.current=null,e.currentTarget.releasePointerCapture(e.pointerId),m(Ut))},Zt=()=>{Wt(Ze),m(Ze)},L=(0,y.useCallback)(async()=>{jt(!0),Nt(null);try{mt(await ne(k))}catch(e){Nt(e instanceof Error?e.message:String(e))}finally{jt(!1)}},[k]),R=(0,y.useCallback)(async()=>{try{mt(await ne(k))}catch{}},[k]);(0,y.useEffect)(()=>{L()},[L]),(0,y.useEffect)(()=>{if(!n.available)return;let e=n.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,y.useEffect)(()=>{if(!n.available)return;let e=!0,t;return te().then(n=>{e&&!n&&(t=window.setInterval(()=>void R(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,y.useEffect)(()=>{let e=Kt.current;if(!e)return;let t=()=>Ht(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,y.useEffect)(()=>{k||(Et([]),Ot(!1),E(null))},[k]),(0,y.useEffect)(()=>{j(e=>{let t=new Set(T.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[T]);let z=(0,y.useMemo)(()=>{let e=new Set(T.map(e=>e.id));return[...T,...Tt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=et(e,t,M.column);return M.descending?-n:n})},[T,Tt,M]),B=(0,y.useMemo)(()=>!t?.open||t.query.trim().length===0?z:z.filter(e=>he(e.name,t)||he(e.originalPath,t)),[z,t?.open,t?.query,t?.matchCase,t?.regex]),Qt=t?.open&&t.query.trim().length>0?B.length===0:z.length===0,V=(0,y.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),$t=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,y.useMemo)(()=>d?z.filter(e=>!e.isDirectory&&e.hasContent&&Ue(e.name)):[],[z,d]),en=(0,y.useMemo)(()=>Xe(z,Je),[z]),tn=(0,y.useMemo)(()=>Xe(H,Ye),[H]),nn=(0,y.useMemo)(()=>H.map(e=>e.id),[H]),U=$t(nn),rn=(0,y.useRef)(null);Ge(rn,t??null,`[data-search-block]`,ve??(()=>void 0),[z]),(0,y.useEffect)(()=>{j(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,y.useEffect)(()=>{xe&&j(new Set(B.map(e=>e.id)))},[xe]);let W=(0,y.useMemo)(()=>z.filter(e=>A.has(e.id)),[z,A]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),an=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&Ft){let t=z.findIndex(e=>e.id===Ft),i=z.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(z[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),It(e.id)},q=(0,y.useCallback)(()=>j(new Set(B.map(e=>e.id))),[B]),J=B.length>0&&B.every(e=>A.has(e.id)),Y=(0,y.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){O(!0);try{let t=await u(e);!t.ok&&!t.cancelled&&await oe(l(v,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[L,G,v]),on=(0,y.useCallback)(async()=>{let e=K.map(e=>e.id);if(F(null),e.length!==0){O(!0);try{let t=await ae(e);!t.ok&&!t.cancelled&&await oe(l(v,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[K,L,v]),sn=async()=>{F(null),O(!0);try{let e=await le(k);!e.ok&&e.failed&&await oe(l(v,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),j(new Set),await L()}finally{O(!1)}},cn=async()=>{O(!0),E(null);try{let e=await re();if(e.cancelled){E(`Elevation was declined — nothing was read.`);return}if(e.failed){E(`The elevated helper could not produce a report. Try again.`);return}Et(e.entries),Ot(!0)}finally{O(!1)}},ln=async()=>{O(!0),F(null);try{await ee(),Et([]),Ot(!1),E(null),await L()}finally{O(!1)}},un=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},dn=e=>{navigator.clipboard.writeText(e.originalPath)},fn=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),N({x:e.clientX,y:e.clientY})};(0,y.useEffect)(()=>(me(`recycle`,A.size>0?(e,t)=>N({x:e,y:t}):null),()=>me(`recycle`,null)),[A]),(0,y.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&F(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(j(new Set),N(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let pn=[{label:v(`restore`),icon:(0,b.jsx)(qe,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:v(`delete_permanently`),icon:(0,b.jsx)(ke,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>F(`delete`)},{label:v(`properties`),icon:(0,b.jsx)(Ie,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&ie(e.id)}},{label:v(`open_original_location`),icon:(0,b.jsx)(de,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&un(e)}},{label:v(`copy_original_path`),icon:(0,b.jsx)(pe,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&dn(e)}},{label:v(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:v(`type`),value:v(C(X))},{label:v(`original_location`),value:X.originalPath||`—`},{label:v(`date_deleted`),value:o(X.deleted),time:X.deleted},{label:v(`size`),value:X.isDirectory?`—`:c(X.size)},...X.owner?[{label:v(`owner`),value:X.owner}]:[],{label:v(`status`),value:X.isOrphan?v(X.hasContent?`record_missing`:`metadata_only`):X.removable?v(`restorable`):v(`other_profile`)}]}:null,mn=W.length>1?l(v,W.length,`k_1_item_selected`,`count_items_selected`):void 0,hn=(0,y.useRef)(``);(0,y.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${mn??``}`;hn.current!==e&&(hn.current=e,Oe?.(Z,mn))},[Z,mn,Oe]);let gn=At?v(`reading`):l(v,z.length,`k_1_item`,`count_items`)+(A.size>0?` · ${v(`count_selected`,{count:A.size})}`:``);(0,y.useEffect)(()=>{_?.(gn)},[gn,_]);let _n=!(t?.open&&t.query.trim().length>0)&&z.length>80,vn=Math.max(1,Math.ceil(Math.max(Vt,304)/x)),Q=_n?Math.min(Math.max(0,Math.floor(zt/x)-4),Math.max(0,z.length-vn)):0,yn=_n?z.slice(Q,Math.min(z.length,Q+vn+8)):z,bn=e=>(0,b.jsxs)(ft,{$checked:A.has(e.id),$columns:qt,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>an(e,t),onContextMenu:t=>fn(t,e),onDoubleClick:()=>{j(new Set([e.id])),It(e.id),Ee?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,b.jsx)(ze,{$checked:A.has(e.id),onClick:t=>{t.stopPropagation(),V([e.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(e.id)?v(`deselect`):v(`select`),type:`button`,children:A.has(e.id)&&(0,b.jsx)(p,{size:10})}),(0,b.jsxs)(pt,{children:[(0,b.jsx)(tt,{entry:e}),(0,b.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,b.jsx)(xt,{children:v(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,b.jsx)(xt,{$other:!0,children:v(`other_profile`)})]}),r.includes(`original`)&&(0,b.jsx)(ht,{children:e.originalPath||`—`}),r.includes(`deleted`)&&(0,b.jsx)(gt,{children:o(e.deleted)}),r.includes(`size`)&&(0,b.jsx)(_t,{children:e.isDirectory?`—`:c(e.size)}),r.includes(`type`)&&(0,b.jsx)(vt,{children:v(C(e))}),(0,b.jsxs)(yt,{children:[e.removable&&!e.isOrphan&&(0,b.jsx)(bt,{onClick:t=>{t.stopPropagation(),u([e.id]).then(L)},title:v(`restore_to_its_original_folder`),type:`button`,children:(0,b.jsx)(qe,{})}),e.removable&&(0,b.jsx)(bt,{$danger:!0,onClick:t=>{t.stopPropagation(),j(new Set([e.id])),F(`delete`)},title:e.isOrphan&&!e.hasContent?v(`remove_the_leftover_record`):v(`delete_permanently`),type:`button`,children:(0,b.jsx)(ke,{size:13})})]})]},e.id),xn=e=>(0,b.jsx)(rt,{entry:e,gridSize:s,onMenu:t=>fn(t,e),onSelect:t=>an(e,t),onShow:()=>{j(new Set([e.id])),It(e.id),Ee?.()},selected:A.has(e.id)},e.id);return(0,b.jsxs)(it,{ref:Gt,onContextMenu:e=>fn(e),children:[Pe&&(0,Ke.createPortal)((0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(Le,{}),(0,b.jsx)(at,{$on:k,onClick:()=>Pt(e=>!e),title:v(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,b.jsx)(_e,{size:16})}),k&&nt&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(h,{disabled:D||Dt,onClick:()=>void cn(),title:v(Dt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,b.jsx)(we,{size:16})}),Dt&&Tt.length>0&&(0,b.jsx)(ot,{disabled:D,onClick:()=>F(`purge`),title:v(`delete_every_orphan`),type:`button`,children:(0,b.jsx)(fe,{size:16})})]}),(0,b.jsx)(h,{disabled:D||G.length===0,onClick:()=>void Y(),title:v(`restore`),type:`button`,children:(0,b.jsx)(qe,{height:16,width:16})}),(0,b.jsx)(ot,{disabled:D||K.length===0,onClick:()=>F(`delete`),title:v(`delete`),type:`button`,children:(0,b.jsx)(ke,{size:16})}),(0,b.jsx)(ot,{disabled:D||z.length===0,onClick:()=>F(`empty`),title:v(`empty`),type:`button`,children:(0,b.jsx)(De,{size:16})}),$e.available&&(0,b.jsx)(h,{onClick:e=>$e.open(e.clientX,e.clientY),title:v(`selection_menu`),type:`button`,children:(0,b.jsx)(Be,{size:16})})]}),Pe),kt&&(0,b.jsx)(Ct,{children:kt}),Mt&&(0,b.jsx)(wt,{children:Mt}),!Mt&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(St,{ref:rn,children:a===`grid`?(0,b.jsxs)(Te,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[z.length>0&&(0,b.jsxs)(be,{children:[(0,b.jsx)(g,{$checked:J,$partial:!J&&A.size>0,"aria-label":v(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?j(new Set):q()},title:v(J?`select_none`:`select_all`),type:`button`,children:J?(0,b.jsx)(p,{size:10}):A.size>0?(0,b.jsx)(f,{}):null}),(0,b.jsx)(`span`,{children:v(J?`select_none`:`select_all`)})]}),!At&&Qt&&(0,b.jsx)(wt,{children:t?.open&&t.query.trim().length>0?v(`no_matching_items`):v(`the_recycle_bin_is_empty`)}),en.map(e=>{let t=e.entries.map(e=>e.id),n=$t(t);return(0,b.jsxs)(je,{children:[(0,b.jsxs)(Fe,{children:[(0,b.jsx)(g,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?v(`select_none`):v(`select_all`),onClick:()=>V(t),title:n.checked?v(`select_none`):v(`select_all`),type:`button`,children:n.checked?(0,b.jsx)(p,{size:10}):n.partial?(0,b.jsx)(f,{}):null}),v(e.label),(0,b.jsx)(Ve,{children:e.entries.length}),(0,b.jsx)(Re,{})]}),(0,b.jsx)(ye,{$size:s,children:e.entries.map(xn)})]},e.id)})]}):(0,b.jsxs)(st,{children:[(0,b.jsxs)(ct,{$columns:qt,children:[(0,b.jsx)(g,{$checked:J,$partial:!J&&A.size>0,onClick:()=>J?j(new Set):q(),title:v(J?`select_none`:`select_all`),type:`button`,children:J?(0,b.jsx)(p,{size:10}):A.size>0&&(0,b.jsx)(f,{})}),(0,b.jsxs)(w,{onClick:()=>$(`name`),type:`button`,children:[v(`name`),S(M,`name`)]}),r.includes(`original`)&&(0,b.jsxs)(w,{onClick:()=>$(`original`),type:`button`,children:[v(`original_location`),S(M,`original`)]}),r.includes(`deleted`)&&(0,b.jsxs)(w,{onClick:()=>$(`deleted`),type:`button`,children:[v(`date_deleted`),S(M,`deleted`)]}),r.includes(`size`)&&(0,b.jsxs)(w,{onClick:()=>$(`size`),type:`button`,children:[v(`size`),S(M,`size`)]}),r.includes(`type`)&&(0,b.jsxs)(w,{onClick:()=>$(`type`),type:`button`,children:[v(`type`),S(M,`type`)]}),(0,b.jsx)(`span`,{})]}),(0,b.jsxs)(lt,{onScroll:e=>Bt(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:Kt,children:[!At&&Qt&&(0,b.jsx)(wt,{children:t?.open&&t.query.trim().length>0?v(`no_matching_items`):v(`the_recycle_bin_is_empty`)}),_n?(0,b.jsx)(ut,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:z.length*x},children:(0,b.jsx)(dt,{style:{transform:`translateY(${Q*x}px)`},children:yn.map(bn)})}):yn.map(bn)]})]})}),d&&a===`list`&&H.length>0&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(Se,{onDoubleClick:Zt,onPointerDown:Jt,onPointerMove:Yt,onPointerUp:Xt,title:v(`drag_to_resize_double_click_to_reset`)}),(0,b.jsxs)(Ne,{style:{height:Ut},children:[(0,b.jsxs)(Ce,{children:[nn.length>0&&(0,b.jsx)(g,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?v(`select_none`):v(`select_all`),onClick:e=>{e.stopPropagation(),V(nn)},title:U.checked?v(`select_none`):v(`select_all`),type:`button`,children:U.checked?(0,b.jsx)(p,{size:10}):U.partial?(0,b.jsx)(f,{}):null}),v(`preview`),(0,b.jsx)(He,{children:H.length})]}),(0,b.jsx)(Te,{children:tn.map(e=>{let t=e.entries.map(e=>e.id),n=$t(t);return(0,b.jsxs)(je,{children:[(0,b.jsxs)(Fe,{children:[(0,b.jsx)(g,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?v(`select_none`):v(`select_all`),onClick:()=>V(t),title:n.checked?v(`select_none`):v(`select_all`),type:`button`,children:n.checked?(0,b.jsx)(p,{size:10}):n.partial?(0,b.jsx)(f,{}):null}),v(e.label),(0,b.jsx)(Ve,{children:e.entries.length}),(0,b.jsx)(Re,{})]}),(0,b.jsx)(ye,{$size:s,children:e.entries.map(xn)})]},e.id)})})]})]})]}),Rt&&(0,b.jsx)(We,{items:pn,onClose:()=>N(null),x:Rt.x,y:Rt.y}),(0,b.jsx)(ce,{confirmLabel:v(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?l(v,z.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?v(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):l(v,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?sn():P===`purge`?ln():on()},open:P!==null,title:v(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Lt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return ue(`yafm.recycle.sort`,n),n})}}function et(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return C(e).localeCompare(C(t),void 0,{sensitivity:`base`})}}function S(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function C(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function tt({entry:e,size:t=18}){let n=se(e.originalPath,e.isDirectory,t>32);return(0,b.jsx)(mt,{$size:t,children:n?(0,b.jsx)(`img`,{alt:``,height:t,src:n,width:t}):e.isDirectory?(0,b.jsx)(de,{size:t}):(0,b.jsx)(ve,{size:t})})}function nt(e){let[t,n]=(0,y.useState)(!1);return(0,y.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function rt({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:a}){let o=(0,y.useRef)(null),s=nt(o),[c,l]=(0,y.useState)(!1),u=!e.isDirectory&&e.hasContent&&s?e.contentPath||e.originalPath:null,ee=d(u,192,e.deleted),te=ee!==null&&!c;return(0,b.jsxs)(Ee,{$busy:!1,$current:!1,$dim:!1,$image:te,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:a,onDoubleClick:i,ref:o,title:e.originalPath||e.name,children:[(0,b.jsx)(Ae,{children:te?(0,b.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>l(!0),src:ee}):(0,b.jsx)(Pe,{children:(0,b.jsx)(tt,{entry:e,size:v(t)})})}),(0,b.jsx)(_,{children:(0,b.jsx)(Oe,{children:e.name})})]})}var it=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,at=e(h)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,ot=e(h)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,st=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ct=e.div`
    display: grid;
    grid-template-columns: ${({$columns:e})=>e};
    gap: 14px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`,w=e.button`
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
    }
`,lt=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,ut=e.div`
    position: relative;
`,dt=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ft=e.div`
    display: grid;
    grid-template-columns: ${({$columns:e})=>e};
    gap: 14px;
    align-items: center;
    height: ${x}px;
    padding: 8px 12px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.38)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$orphan:e})=>e?.72:1};
    cursor: default;
    user-select: none;
    box-sizing: border-box;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`,T=e.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pt=e(T)`
    display: flex;
    align-items: center;
    gap: 9px;
`,mt=e.span`
    display: grid;
    place-items: center;
    width: ${({$size:e=18})=>e}px;
    height: ${({$size:e=18})=>e}px;
    flex-shrink: 0;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`,ht=e(T)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,gt=e(T)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,_t=e(T)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,vt=e(T)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,yt=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,bt=e.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    opacity: 0;
    transition: opacity 120ms ease, background 120ms ease;

    svg {
        width: 13px;
        height: 13px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.7;
    }

    &:hover {
        background: ${({$danger:e})=>e?`rgba(248, 113, 113, 0.2)`:`rgba(148, 163, 184, 0.2)`};
        color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-primary)`};
    }
`,xt=e.span`
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$other:e})=>e?`rgba(148, 163, 184, 0.35)`:`rgba(251, 191, 36, 0.35)`};
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    color: ${({$other:e})=>e?`var(--text-muted)`:`#fcd34d`};
    white-space: nowrap;
`,St=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Ct=e.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,wt=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{$e as RecycleView};