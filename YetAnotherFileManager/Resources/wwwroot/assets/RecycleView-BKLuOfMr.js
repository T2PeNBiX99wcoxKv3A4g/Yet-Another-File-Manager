import{D as e,G as t,J as n,Lt as r,P as i,Rt as ee,Sn as a,U as te,Z as ne,dn as o,lt as re,mn as s,q as c,un as ie,ut as ae,vn as l,yn as u}from"./panel-CuJdu0_t.js";import{A as oe,At as se,B as ce,C as le,D as ue,E as de,Et as fe,F as d,H as pe,I as me,L as he,M as ge,N as _e,O as ve,Ot as ye,P as be,R as xe,S as f,T as Se,U as Ce,Vt as p,Xt as m,b as we,it as Te,j as Ee,k as h,w as De}from"./scrollbars-B4MydRL5.js";import{E as Oe,F as ke,O as Ae,S as je,a as Me,dt as Ne,j as Pe,o as Fe,st as Ie,v as Le}from"./files-DgIc87fF.js";import{C as Re,T as ze,n as g,r as Be}from"./main-ZR5U5-zw.js";import{a as Ve,c as He,i as Ue,l as We,n as Ge,r as Ke,s as qe,t as Je}from"./grouping-BTCQunqq.js";import{a as Ye,l as Xe,r as Ze}from"./storage-B7YE2aWr.js";import{t as Qe}from"./textSearch-BuBtDwYB.js";var $e=m(),_=a(u()),v=o(),et=e=>(0,v.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,v.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,v.jsx)(`path`,{d:`M4 4v6h6`})]}),tt=38;function nt({onOpenLocation:a,find:o,columns:c,mode:l,gridSize:u,iconSize:ce,showPreview:d,imageStripHeight:me,onImageStripHeight:he,onSearchMatches:xe,selectMatchesToken:Ce,onShowDetails:m,onPreviewChange:Ne,platform:Ie,toolbarSlot:nt,onStatusChange:at}){let S=ie(),C=Ve(`recycle`),_t=Ie===`windows`,[w,Dt]=(0,_.useState)([]),[Ot,kt]=(0,_.useState)([]),[T,At]=(0,_.useState)(!1),[jt,E]=(0,_.useState)(null),[Mt,Nt]=(0,_.useState)(!0),[D,O]=(0,_.useState)(!1),[Pt,Ft]=(0,_.useState)(null),[k,It]=(0,_.useState)(!1),[A,j]=(0,_.useState)(()=>new Set),[Lt,Rt]=(0,_.useState)(null),[M,zt]=(0,_.useState)(()=>{let e=Ze(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Bt,N]=(0,_.useState)(null),[P,F]=(0,_.useState)(null),[Vt,Ht]=(0,_.useState)(0),[Ut,Wt]=(0,_.useState)(600),I=we(me,he),Gt=(0,_.useRef)(null),Kt=(0,_.useRef)(null),qt=(0,_.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...c.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...c.includes(`deleted`)?[`150px`]:[],...c.includes(`size`)?[`90px`]:[],...c.includes(`type`)?[`80px`]:[],`58px`].join(` `),[c]),L=(0,_.useCallback)(async()=>{Nt(!0),Ft(null);try{Dt(await je(k))}catch(e){Ft(fe(e))}finally{Nt(!1)}},[k]),R=(0,_.useCallback)(async()=>{try{Dt(await je(k))}catch{}},[k]);(0,_.useEffect)(()=>{L()},[L]),(0,_.useEffect)(()=>{if(!s.available)return;let e=s.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,_.useEffect)(()=>{if(!s.available)return;let e=!0,t;return Ae().then(n=>{e&&!n&&(t=window.setInterval(()=>void R(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,_.useEffect)(()=>{let e=Kt.current;if(!e)return;let t=()=>Wt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,_.useEffect)(()=>{k||(kt([]),At(!1),E(null))},[k]),(0,_.useEffect)(()=>{j(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let z=(0,_.useMemo)(()=>{let e=new Set(w.map(e=>e.id));return[...w,...Ot.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=rt(e,t,M.column);return M.descending?-n:n})},[w,Ot,M]),B=(0,_.useMemo)(()=>!o?.open||o.query.trim().length===0?z:z.filter(e=>Xe(e.name,o)||Xe(e.originalPath,o)),[z,o?.open,o?.query,o?.matchCase,o?.regex]),Jt=o?.open&&o.query.trim().length>0?B.length===0:z.length===0,V=(0,_.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Yt=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,_.useMemo)(()=>d?z.filter(e=>!e.isDirectory&&e.hasContent&&We(e.name)):[],[z,d]),Xt=(0,_.useMemo)(()=>Ke(z,Je,e=>e),[z]),Zt=(0,_.useMemo)(()=>Ke(H,Ge,e=>e),[H]),Qt=(0,_.useMemo)(()=>H.map(e=>e.id),[H]),U=Yt(Qt),$t=(0,_.useRef)(null);Qe($t,o??null,`[data-search-block]`,xe??(()=>void 0),[z]),(0,_.useEffect)(()=>{j(new Set)},[o?.open,o?.query,o?.matchCase,o?.regex]),(0,_.useEffect)(()=>{Ce&&j(new Set(B.map(e=>e.id)))},[Ce]);let W=(0,_.useMemo)(()=>z.filter(e=>A.has(e.id)),[z,A]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),en=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&Lt){let t=z.findIndex(e=>e.id===Lt),i=z.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(z[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Rt(e.id)},q=(0,_.useCallback)(()=>j(new Set(B.map(e=>e.id))),[B]),J=B.length>0&&B.every(e=>A.has(e.id)),Y=(0,_.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){O(!0);try{let t=await Pe(e);!t.ok&&!t.cancelled&&await ze(p(S,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[L,G,S]),tn=(0,_.useCallback)(async()=>{let e=K.map(e=>e.id);if(F(null),e.length!==0){O(!0);try{let t=await Me(e);!t.ok&&!t.cancelled&&await ze(p(S,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[K,L,S]),nn=async()=>{F(null),O(!0);try{let e=await Fe(k);!e.ok&&e.failed&&await ze(p(S,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),j(new Set),await L()}finally{O(!1)}},rn=async()=>{O(!0),E(null);try{let e=await Le();if(e.cancelled){E(`Elevation was declined — nothing was read.`);return}if(e.failed){E(`The elevated helper could not produce a report. Try again.`);return}kt(e.entries),At(!0)}finally{O(!1)}},an=async()=>{O(!0),F(null);try{await Oe(),kt([]),At(!1),E(null),await L()}finally{O(!1)}},on=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));a(t>0?e.originalPath.slice(0,t):e.originalPath)},sn=e=>{He(e.originalPath)},cn=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),N({x:e.clientX,y:e.clientY})};(0,_.useEffect)(()=>(Ue(`recycle`,A.size>0?(e,t)=>N({x:e,y:t}):null),()=>Ue(`recycle`,null)),[A]),(0,_.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&F(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(j(new Set),N(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let ln=[{label:S(`restore`),icon:(0,v.jsx)(et,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:S(`delete_permanently`),icon:(0,v.jsx)(r,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>F(`delete`)},{label:S(`properties`),icon:(0,v.jsx)(ne,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&ke(e.id)}},{label:S(`open_original_location`),icon:(0,v.jsx)(n,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&on(e)}},{label:S(`copy_original_path`),icon:(0,v.jsx)(i,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&sn(e)}},{label:S(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:S(`type`),value:S(b(X))},{label:S(`original_location`),value:X.originalPath||`—`},{label:S(`date_deleted`),value:se(X.deleted),time:X.deleted},{label:S(`size`),value:X.isDirectory?`—`:ye(X.size)},...X.owner?[{label:S(`owner`),value:X.owner}]:[],{label:S(`status`),value:X.isOrphan?S(X.hasContent?`record_missing`:`metadata_only`):X.removable?S(`restorable`):S(`other_profile`)}]}:null,un=W.length>1?p(S,W.length,`k_1_item_selected`,`count_items_selected`):void 0,dn=(0,_.useRef)(``);(0,_.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${un??``}`;dn.current!==e&&(dn.current=e,Ne?.(Z,un))},[Z,un,Ne]);let fn=Mt?S(`reading`):p(S,z.length,`k_1_item`,`count_items`)+(A.size>0?` · ${S(`count_selected`,{count:A.size})}`:``);(0,_.useEffect)(()=>{at?.(fn)},[fn,at]);let Q=Math.max(tt,ce+20),pn=!(o?.open&&o.query.trim().length>0)&&z.length>80,mn=Math.max(1,Math.ceil(Math.max(Ut,Q*8)/Q)),hn=pn?Math.min(Math.max(0,Math.floor(Vt/Q)-4),Math.max(0,z.length-mn)):0,gn=pn?z.slice(hn,Math.min(z.length,hn+mn+8)):z,_n=t=>(0,v.jsxs)(ht,{$checked:A.has(t.id),$columns:qt,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>en(t,e),onContextMenu:e=>cn(e,t),onDoubleClick:()=>{j(new Set([t.id])),Rt(t.id),m?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,v.jsx)(oe,{$checked:A.has(t.id),onClick:e=>{e.stopPropagation(),V([t.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(t.id)?S(`deselect`):S(`select`),type:`button`,children:A.has(t.id)&&(0,v.jsx)(e,{size:10})}),(0,v.jsxs)(gt,{children:[(0,v.jsx)(it,{entry:t,size:ce}),(0,v.jsx)(`span`,{children:t.name}),t.isOrphan&&(0,v.jsx)(Te,{tone:`amber`,children:S(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,v.jsx)(Te,{children:S(`other_profile`)})]}),c.includes(`original`)&&(0,v.jsx)(vt,{children:t.originalPath||`—`}),c.includes(`deleted`)&&(0,v.jsx)(yt,{children:se(t.deleted)}),c.includes(`size`)&&(0,v.jsx)(bt,{children:t.isDirectory?`—`:ye(t.size)}),c.includes(`type`)&&(0,v.jsx)(xt,{children:S(b(t))}),(0,v.jsxs)(St,{children:[t.removable&&!t.isOrphan&&(0,v.jsx)(Ct,{onClick:e=>{e.stopPropagation(),Pe([t.id]).then(L)},title:S(`restore_to_its_original_folder`),type:`button`,children:(0,v.jsx)(et,{})}),t.removable&&(0,v.jsx)(Ct,{$danger:!0,onClick:e=>{e.stopPropagation(),j(new Set([t.id])),F(`delete`)},title:t.isOrphan&&!t.hasContent?S(`remove_the_leftover_record`):S(`delete_permanently`),type:`button`,children:(0,v.jsx)(r,{size:13})})]})]},t.id),vn=e=>(0,v.jsx)(ot,{entry:e,gridSize:u,onMenu:t=>cn(t,e),onSelect:t=>en(e,t),onShow:()=>{j(new Set([e.id])),Rt(e.id),m?.()},selected:A.has(e.id)},e.id);return(0,v.jsxs)(st,{ref:Gt,onContextMenu:e=>cn(e),children:[nt&&(0,$e.createPortal)((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Be,{}),(0,v.jsx)(ct,{$on:k,onClick:()=>It(e=>!e),title:S(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,v.jsx)(t,{size:16})}),k&&_t&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(g,{disabled:D||T,onClick:()=>void rn(),title:S(T?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,v.jsx)(re,{size:16})}),T&&Ot.length>0&&(0,v.jsx)(lt,{disabled:D,onClick:()=>F(`purge`),title:S(`delete_every_orphan`),type:`button`,children:(0,v.jsx)(te,{size:16})})]}),(0,v.jsx)(g,{disabled:D||G.length===0,onClick:()=>void Y(),title:S(`restore`),type:`button`,children:(0,v.jsx)(et,{height:16,width:16})}),(0,v.jsx)(lt,{disabled:D||K.length===0,onClick:()=>F(`delete`),title:S(`delete`),type:`button`,children:(0,v.jsx)(r,{size:16})}),(0,v.jsx)(lt,{disabled:D||z.length===0,onClick:()=>F(`empty`),title:S(`empty`),type:`button`,children:(0,v.jsx)(ee,{size:16})}),C.available&&(0,v.jsx)(g,{onClick:e=>C.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,v.jsx)(ae,{size:16})})]}),nt),jt&&(0,v.jsx)(Tt,{children:jt}),Pt&&(0,v.jsx)(Et,{children:Pt}),!Pt&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(wt,{ref:$t,children:l===`grid`?(0,v.jsxs)(le,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[z.length>0&&(0,v.jsxs)(ve,{children:[(0,v.jsx)(h,{$checked:J,$partial:!J&&A.size>0,"aria-label":S(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?j(new Set):q()},title:S(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):A.size>0?(0,v.jsx)(f,{}):null}),(0,v.jsx)(`span`,{children:S(J?`select_none`:`select_all`)})]}),!Mt&&Jt&&(0,v.jsx)(Et,{children:o?.open&&o.query.trim().length>0?S(`no_matching_items`):S(`the_recycle_bin_is_empty`)}),Xt.map(t=>{let n=t.items.map(e=>e.id),r=Yt(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Se,{children:[(0,v.jsx)(h,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?S(`select_none`):S(`select_all`),onClick:()=>V(n),title:r.checked?S(`select_none`):S(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),S(t.label),(0,v.jsx)(De,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(pe,{$size:u,children:t.items.map(vn)})]},t.id)})]}):(0,v.jsxs)(ut,{children:[(0,v.jsxs)(dt,{$columns:qt,children:[(0,v.jsx)(h,{$checked:J,$partial:!J&&A.size>0,onClick:()=>J?j(new Set):q(),title:S(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):A.size>0&&(0,v.jsx)(f,{})}),(0,v.jsxs)(x,{onClick:()=>$(`name`),type:`button`,children:[S(`name`),y(M,`name`)]}),c.includes(`original`)&&(0,v.jsxs)(x,{onClick:()=>$(`original`),type:`button`,children:[S(`original_location`),y(M,`original`)]}),c.includes(`deleted`)&&(0,v.jsxs)(x,{onClick:()=>$(`deleted`),type:`button`,children:[S(`date_deleted`),y(M,`deleted`)]}),c.includes(`size`)&&(0,v.jsxs)(x,{onClick:()=>$(`size`),type:`button`,children:[S(`size`),y(M,`size`)]}),c.includes(`type`)&&(0,v.jsxs)(x,{onClick:()=>$(`type`),type:`button`,children:[S(`type`),y(M,`type`)]}),(0,v.jsx)(`span`,{})]}),(0,v.jsxs)(ft,{onScroll:e=>Ht(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:Kt,children:[!Mt&&Jt&&(0,v.jsx)(Et,{children:o?.open&&o.query.trim().length>0?S(`no_matching_items`):S(`the_recycle_bin_is_empty`)}),pn?(0,v.jsx)(pt,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:z.length*Q},children:(0,v.jsx)(mt,{style:{transform:`translateY(${hn*Q}px)`},children:gn.map(_n)})}):gn.map(_n)]})]})}),d&&l===`list`&&H.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Ee,{onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:S(`drag_to_resize_double_click_to_reset`)}),(0,v.jsxs)(ge,{style:{height:I.height},children:[(0,v.jsxs)(be,{children:[Qt.length>0&&(0,v.jsx)(h,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?S(`select_none`):S(`select_all`),onClick:e=>{e.stopPropagation(),V(Qt)},title:U.checked?S(`select_none`):S(`select_all`),type:`button`,children:U.checked?(0,v.jsx)(e,{size:10}):U.partial?(0,v.jsx)(f,{}):null}),S(`preview`),(0,v.jsx)(_e,{children:H.length})]}),(0,v.jsx)(le,{children:Zt.map(t=>{let n=t.items.map(e=>e.id),r=Yt(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Se,{children:[(0,v.jsx)(h,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?S(`select_none`):S(`select_all`),onClick:()=>V(n),title:r.checked?S(`select_none`):S(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),S(t.label),(0,v.jsx)(De,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(pe,{$size:u,children:t.items.map(vn)})]},t.id)})})]})]})]}),Bt&&(0,v.jsx)(qe,{items:ln,onClose:()=>N(null),x:Bt.x,y:Bt.y}),(0,v.jsx)(Re,{confirmLabel:S(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?p(S,z.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?S(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):p(S,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?nn():P===`purge`?an():tn()},open:P!==null,title:S(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){zt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Ye(`yafm.recycle.sort`,n),n})}}function rt(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return b(e).localeCompare(b(t),void 0,{sensitivity:`base`})}}function y(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function b(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function it({entry:e,size:t=18,near:r=!0}){let i=Ie(r?e.originalPath:null,e.isDirectory,t>32);return(0,v.jsx)(_t,{$size:t,children:i?(0,v.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,v.jsx)(n,{size:t}):(0,v.jsx)(c,{size:t})})}function at(e){let[t,n]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function ot({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:ee}){let a=(0,_.useRef)(null),te=at(a),[ne,o]=(0,_.useState)(!1),re=!e.isDirectory&&e.hasContent&&te?e.contentPath||e.originalPath:null,s=Ne(re,192,e.deleted),c=s!==null&&!ne;return(0,v.jsxs)(d,{$busy:!1,$current:!1,$dim:!1,$image:c,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:ee,onDoubleClick:i,ref:a,title:e.originalPath||e.name,children:[(0,v.jsx)(xe,{children:c?(0,v.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:s}):(0,v.jsx)(he,{children:(0,v.jsx)(it,{entry:e,near:te,size:Ce(t)})})}),(0,v.jsx)(C,{children:(0,v.jsx)(ce,{children:e.name})})]})}var st=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ct=l(g)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,lt=l(g)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,ut=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,dt=l.div`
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
`,x=l.button`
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
`,ft=l.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,pt=l.div`
    position: relative;
`,mt=l.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ht=l.div`
    display: grid;
    grid-template-columns: ${({$columns:e})=>e};
    gap: 14px;
    align-items: center;
    height: ${({$height:e})=>e}px;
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
`,S=l.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gt=l(S)`
    display: flex;
    align-items: center;
    gap: 9px;
`,C=l(me)`
    user-select: none;
`,_t=l.span`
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
`,vt=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,yt=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,bt=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,xt=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,St=l.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Ct=l.button`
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
`,wt=l.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Tt=l.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Et=l.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{nt as RecycleView};