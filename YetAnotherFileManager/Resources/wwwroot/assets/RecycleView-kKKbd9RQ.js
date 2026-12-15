import{D as e,G as t,It as n,J as r,Lt as i,P as ee,U as a,Z as te,_n as o,bn as s,cn as ne,fn as c,gn as l,ln as re,lt as ie,q as u,ut as ae}from"./panel-BdA7hLwv.js";import{A as oe,At as se,B as ce,C as le,D as ue,E as de,Et as fe,F as d,H as pe,I as me,L as he,M as ge,N as _e,O as ve,Ot as ye,P as be,R as xe,S as f,T as Se,U as Ce,Vt as p,Xt as we,b as Te,it as Ee,j as De,k as m,w as Oe}from"./scrollbars-D4kNL76V.js";import{E as ke,F as Ae,O as je,S as Me,a as Ne,dt as Pe,j as Fe,o as Ie,st as Le,v as Re}from"./files-D0g_vQf7.js";import{C as ze,T as h,n as g,r as Be}from"./main-BRw7PA5U.js";import{a as Ve,c as He,i as Ue,l as We,n as Ge,r as Ke,s as qe,t as Je}from"./grouping-BWoDhApR.js";import{a as Ye,l as Xe,r as Ze}from"./storage-BjM9bpSD.js";import{t as Qe}from"./textSearch-DRrkhTD1.js";var $e=we(),_=s(o()),v=re(),y=e=>(0,v.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,v.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,v.jsx)(`path`,{d:`M4 4v6h6`})]}),et=38,b=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),tt=new Intl.Collator(void 0,{sensitivity:`base`});function x({onOpenLocation:o,find:s,columns:l,mode:re,gridSize:u,iconSize:ce,showPreview:d,imageStripHeight:me,onImageStripHeight:he,onSearchMatches:xe,selectMatchesToken:Ce,onShowDetails:we,onPreviewChange:Pe,platform:Le,toolbarSlot:b,onStatusChange:tt}){let x=ne(),ot=Ve(`recycle`),w=Le===`windows`,[T,vt]=(0,_.useState)([]),[Ot,kt]=(0,_.useState)([]),[At,jt]=(0,_.useState)(!1),[Mt,E]=(0,_.useState)(null),[Nt,Pt]=(0,_.useState)(!0),[D,O]=(0,_.useState)(!1),[Ft,It]=(0,_.useState)(null),[k,Lt]=(0,_.useState)(!1),[A,j]=(0,_.useState)(()=>new Set),[Rt,zt]=(0,_.useState)(null),[M,Bt]=(0,_.useState)(()=>{let e=Ze(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Vt,N]=(0,_.useState)(null),[P,F]=(0,_.useState)(null),[Ht,Ut]=(0,_.useState)(0),[Wt,Gt]=(0,_.useState)(600),I=Te(me,he),Kt=(0,_.useRef)(null),qt=(0,_.useRef)(null),Jt=(0,_.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...l.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...l.includes(`deleted`)?[`150px`]:[],...l.includes(`size`)?[`90px`]:[],...l.includes(`type`)?[`80px`]:[],`58px`].join(` `),[l]),L=(0,_.useCallback)(async()=>{Pt(!0),It(null);try{vt(await Me(k))}catch(e){It(fe(e))}finally{Pt(!1)}},[k]),R=(0,_.useCallback)(async()=>{try{vt(await Me(k))}catch{}},[k]);(0,_.useEffect)(()=>{L()},[L]),(0,_.useEffect)(()=>{if(!c.available)return;let e=c.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,_.useEffect)(()=>{if(!c.available)return;let e=!0,t;return je().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||R()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,_.useEffect)(()=>{let e=qt.current;if(!e)return;let t=()=>Gt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,_.useEffect)(()=>{k||(kt([]),jt(!1),E(null))},[k]),(0,_.useEffect)(()=>{j(e=>{let t=new Set(T.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[T]);let z=(0,_.useMemo)(()=>{let e=new Set(T.map(e=>e.id)),t=[...T,...Ot.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,nt(e,M.column));return t.sort((e,t)=>{let r=rt(n.get(e),n.get(t),M.column);return M.descending?-r:r})},[T,Ot,M]),B=(0,_.useMemo)(()=>!s?.open||s.query.trim().length===0?z:z.filter(e=>Xe(e.name,s)||Xe(e.originalPath,s)),[z,s?.open,s?.query,s?.matchCase,s?.regex]),Yt=s?.open&&s.query.trim().length>0?B.length===0:z.length===0,V=(0,_.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Xt=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,_.useMemo)(()=>d?z.filter(e=>!e.isDirectory&&e.hasContent&&We(e.name)):[],[z,d]),Zt=(0,_.useMemo)(()=>Ke(z,Je,e=>e),[z]),Qt=(0,_.useMemo)(()=>Ke(H,Ge,e=>e),[H]),$t=(0,_.useMemo)(()=>H.map(e=>e.id),[H]),U=Xt($t),en=(0,_.useRef)(null);Qe(en,s??null,`[data-search-block]`,xe??(()=>void 0),[z]),(0,_.useEffect)(()=>{j(new Set)},[s?.open,s?.query,s?.matchCase,s?.regex]),(0,_.useEffect)(()=>{Ce&&j(new Set(B.map(e=>e.id)))},[Ce]);let W=(0,_.useMemo)(()=>z.filter(e=>A.has(e.id)),[z,A]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),tn=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&Rt){let t=z.findIndex(e=>e.id===Rt),i=z.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(z[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),zt(e.id)},q=(0,_.useCallback)(()=>j(new Set(B.map(e=>e.id))),[B]),J=B.length>0&&B.every(e=>A.has(e.id)),Y=(0,_.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){O(!0);try{let t=await Fe(e);!t.ok&&!t.cancelled&&await h(p(x,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[L,G,x]),nn=(0,_.useCallback)(async()=>{let e=K.map(e=>e.id);if(F(null),e.length!==0){O(!0);try{let t=await Ne(e);!t.ok&&!t.cancelled&&await h(p(x,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[K,L,x]),rn=async()=>{F(null),O(!0);try{let e=await Ie(k);!e.ok&&e.failed&&await h(p(x,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),j(new Set),await L()}finally{O(!1)}},an=async()=>{O(!0),E(null);try{let e=await Re();if(e.cancelled){E(`Elevation was declined — nothing was read.`);return}if(e.failed){E(`The elevated helper could not produce a report. Try again.`);return}kt(e.entries),jt(!0)}finally{O(!1)}},on=async()=>{O(!0),F(null);try{await ke(),kt([]),jt(!1),E(null),await L()}finally{O(!1)}},sn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));o(t>0?e.originalPath.slice(0,t):e.originalPath)},cn=e=>{He(e.originalPath)},ln=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),N({x:e.clientX,y:e.clientY})};(0,_.useEffect)(()=>(Ue(`recycle`,A.size>0?(e,t)=>N({x:e,y:t}):null),()=>Ue(`recycle`,null)),[A]),(0,_.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&F(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(j(new Set),N(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let un=[{label:x(`restore`),icon:(0,v.jsx)(y,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:x(`delete_permanently`),icon:(0,v.jsx)(n,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>F(`delete`)},{label:x(`properties`),icon:(0,v.jsx)(te,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&Ae(e.id)}},{label:x(`open_original_location`),icon:(0,v.jsx)(r,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&sn(e)}},{label:x(`copy_original_path`),icon:(0,v.jsx)(ee,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&cn(e)}},{label:x(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:x(`type`),value:x(it(X))},{label:x(`original_location`),value:X.originalPath||`—`},{label:x(`date_deleted`),value:se(X.deleted),time:X.deleted},{label:x(`size`),value:X.isDirectory?`—`:ye(X.size)},...X.owner?[{label:x(`owner`),value:X.owner}]:[],{label:x(`status`),value:X.isOrphan?x(X.hasContent?`record_missing`:`metadata_only`):X.removable?x(`restorable`):x(`other_profile`)}]}:null,dn=W.length>1?p(x,W.length,`k_1_item_selected`,`count_items_selected`):void 0,fn=(0,_.useRef)(``);(0,_.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${dn??``}`;fn.current!==e&&(fn.current=e,Pe?.(Z,dn))},[Z,dn,Pe]);let pn=Nt?x(`reading`):p(x,z.length,`k_1_item`,`count_items`)+(A.size>0?` · ${x(`count_selected`,{count:A.size})}`:``);(0,_.useEffect)(()=>{tt?.(pn)},[pn,tt]);let Q=Math.max(et,ce+20),mn=!(s?.open&&s.query.trim().length>0)&&z.length>80,hn=Math.max(1,Math.ceil(Math.max(Wt,Q*8)/Q)),gn=mn?Math.min(Math.max(0,Math.floor(Ht/Q)-4),Math.max(0,z.length-hn)):0,_n=mn?z.slice(gn,Math.min(z.length,gn+hn+8)):z,vn=t=>(0,v.jsxs)(gt,{$checked:A.has(t.id),$columns:Jt,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>tn(t,e),onContextMenu:e=>ln(e,t),onDoubleClick:()=>{j(new Set([t.id])),zt(t.id),we?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,v.jsx)(oe,{$checked:A.has(t.id),onClick:e=>{e.stopPropagation(),V([t.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(t.id)?x(`deselect`):x(`select`),type:`button`,children:A.has(t.id)&&(0,v.jsx)(e,{size:10})}),(0,v.jsxs)(_t,{children:[(0,v.jsx)(at,{entry:t,size:ce}),(0,v.jsx)(`span`,{children:t.name}),t.isOrphan&&(0,v.jsx)(Ee,{tone:`amber`,children:x(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,v.jsx)(Ee,{children:x(`other_profile`)})]}),l.includes(`original`)&&(0,v.jsx)(yt,{children:t.originalPath||`—`}),l.includes(`deleted`)&&(0,v.jsx)(bt,{children:se(t.deleted)}),l.includes(`size`)&&(0,v.jsx)(xt,{children:t.isDirectory?`—`:ye(t.size)}),l.includes(`type`)&&(0,v.jsx)(St,{children:x(it(t))}),(0,v.jsxs)(Ct,{children:[t.removable&&!t.isOrphan&&(0,v.jsx)(wt,{onClick:e=>{e.stopPropagation(),Fe([t.id]).then(L)},title:x(`restore_to_its_original_folder`),type:`button`,children:(0,v.jsx)(y,{})}),t.removable&&(0,v.jsx)(wt,{$danger:!0,onClick:e=>{e.stopPropagation(),j(new Set([t.id])),F(`delete`)},title:t.isOrphan&&!t.hasContent?x(`remove_the_leftover_record`):x(`delete_permanently`),type:`button`,children:(0,v.jsx)(n,{size:13})})]})]},t.id),yn=e=>(0,v.jsx)(st,{entry:e,gridSize:u,onMenu:t=>ln(t,e),onSelect:t=>tn(e,t),onShow:()=>{j(new Set([e.id])),zt(e.id),we?.()},selected:A.has(e.id)},e.id);return(0,v.jsxs)(ct,{ref:Kt,onContextMenu:e=>ln(e),children:[b&&(0,$e.createPortal)((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Be,{}),(0,v.jsx)(lt,{$on:k,onClick:()=>Lt(e=>!e),title:x(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,v.jsx)(t,{size:16})}),k&&w&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(g,{disabled:D||At,onClick:()=>void an(),title:x(At?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,v.jsx)(ie,{size:16})}),At&&Ot.length>0&&(0,v.jsx)(ut,{disabled:D,onClick:()=>F(`purge`),title:x(`delete_every_orphan`),type:`button`,children:(0,v.jsx)(a,{size:16})})]}),(0,v.jsx)(g,{disabled:D||G.length===0,onClick:()=>void Y(),title:x(`restore`),type:`button`,children:(0,v.jsx)(y,{height:16,width:16})}),(0,v.jsx)(ut,{disabled:D||K.length===0,onClick:()=>F(`delete`),title:x(`delete`),type:`button`,children:(0,v.jsx)(n,{size:16})}),(0,v.jsx)(ut,{disabled:D||z.length===0,onClick:()=>F(`empty`),title:x(`empty`),type:`button`,children:(0,v.jsx)(i,{size:16})}),ot.available&&(0,v.jsx)(g,{onClick:e=>ot.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,v.jsx)(ae,{size:16})})]}),b),Mt&&(0,v.jsx)(Et,{children:Mt}),Ft&&(0,v.jsx)(Dt,{children:Ft}),!Ft&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Tt,{ref:en,children:re===`grid`?(0,v.jsxs)(le,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[z.length>0&&(0,v.jsxs)(ve,{children:[(0,v.jsx)(m,{$checked:J,$partial:!J&&A.size>0,"aria-label":x(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?j(new Set):q()},title:x(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):A.size>0?(0,v.jsx)(f,{}):null}),(0,v.jsx)(`span`,{children:x(J?`select_none`:`select_all`)})]}),!Nt&&Yt&&(0,v.jsx)(Dt,{children:s?.open&&s.query.trim().length>0?x(`no_matching_items`):x(`the_recycle_bin_is_empty`)}),Zt.map(t=>{let n=t.items.map(e=>e.id),r=Xt(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Se,{children:[(0,v.jsx)(m,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?x(`select_none`):x(`select_all`),onClick:()=>V(n),title:r.checked?x(`select_none`):x(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),x(t.label),(0,v.jsx)(Oe,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(pe,{$size:u,children:t.items.map(yn)})]},t.id)})]}):(0,v.jsxs)(dt,{children:[(0,v.jsxs)(ft,{$columns:Jt,children:[(0,v.jsx)(m,{$checked:J,$partial:!J&&A.size>0,onClick:()=>J?j(new Set):q(),title:x(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):A.size>0&&(0,v.jsx)(f,{})}),(0,v.jsxs)(C,{onClick:()=>$(`name`),type:`button`,children:[x(`name`),S(M,`name`)]}),l.includes(`original`)&&(0,v.jsxs)(C,{onClick:()=>$(`original`),type:`button`,children:[x(`original_location`),S(M,`original`)]}),l.includes(`deleted`)&&(0,v.jsxs)(C,{onClick:()=>$(`deleted`),type:`button`,children:[x(`date_deleted`),S(M,`deleted`)]}),l.includes(`size`)&&(0,v.jsxs)(C,{onClick:()=>$(`size`),type:`button`,children:[x(`size`),S(M,`size`)]}),l.includes(`type`)&&(0,v.jsxs)(C,{onClick:()=>$(`type`),type:`button`,children:[x(`type`),S(M,`type`)]}),(0,v.jsx)(`span`,{})]}),(0,v.jsxs)(pt,{onScroll:e=>Ut(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:qt,children:[!Nt&&Yt&&(0,v.jsx)(Dt,{children:s?.open&&s.query.trim().length>0?x(`no_matching_items`):x(`the_recycle_bin_is_empty`)}),mn?(0,v.jsx)(mt,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:z.length*Q},children:(0,v.jsx)(ht,{style:{transform:`translateY(${gn*Q}px)`},children:_n.map(vn)})}):_n.map(vn)]})]})}),d&&re===`list`&&H.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(De,{onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:x(`drag_to_resize_double_click_to_reset`)}),(0,v.jsxs)(ge,{style:{height:I.height},children:[(0,v.jsxs)(be,{children:[$t.length>0&&(0,v.jsx)(m,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?x(`select_none`):x(`select_all`),onClick:e=>{e.stopPropagation(),V($t)},title:U.checked?x(`select_none`):x(`select_all`),type:`button`,children:U.checked?(0,v.jsx)(e,{size:10}):U.partial?(0,v.jsx)(f,{}):null}),x(`preview`),(0,v.jsx)(_e,{children:H.length})]}),(0,v.jsx)(le,{children:Qt.map(t=>{let n=t.items.map(e=>e.id),r=Xt(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Se,{children:[(0,v.jsx)(m,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?x(`select_none`):x(`select_all`),onClick:()=>V(n),title:r.checked?x(`select_none`):x(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),x(t.label),(0,v.jsx)(Oe,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(pe,{$size:u,children:t.items.map(yn)})]},t.id)})})]})]})]}),Vt&&(0,v.jsx)(qe,{items:un,onClose:()=>N(null),x:Vt.x,y:Vt.y}),(0,v.jsx)(ze,{confirmLabel:x(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?p(x,z.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?x(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):p(x,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?rn():P===`purge`?on():nn()},open:P!==null,title:x(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Bt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Ye(`yafm.recycle.sort`,n),n})}}function nt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return it(e)}}function rt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?tt.compare(String(e),String(t)):b.compare(String(e),String(t))}function S(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function it(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function at({entry:e,size:t=18,near:n=!0}){let i=Le(n?e.originalPath:null,e.isDirectory,t>32);return(0,v.jsx)(vt,{$size:t,children:i?(0,v.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,v.jsx)(r,{size:t}):(0,v.jsx)(u,{size:t})})}function ot(e){let[t,n]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function st({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:ee}){let a=(0,_.useRef)(null),te=ot(a),[o,s]=(0,_.useState)(!1),ne=!e.isDirectory&&e.hasContent&&te?e.contentPath||e.originalPath:null,c=Pe(ne,192,e.deleted),l=c!==null&&!o;return(0,v.jsxs)(d,{$busy:!1,$current:!1,$dim:!1,$image:l,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:ee,onDoubleClick:i,ref:a,title:e.originalPath||e.name,children:[(0,v.jsx)(xe,{children:l?(0,v.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>s(!0),src:c}):(0,v.jsx)(he,{children:(0,v.jsx)(at,{entry:e,near:te,size:Ce(t)})})}),(0,v.jsx)(T,{children:(0,v.jsx)(ce,{children:e.name})})]})}var ct=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,lt=l(g)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,ut=l(g)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,dt=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ft=l.div`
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
`,C=l.button`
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
`,pt=l.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,mt=l.div`
    position: relative;
`,ht=l.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,gt=l.div`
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
`,w=l.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_t=l(w)`
    display: flex;
    align-items: center;
    gap: 9px;
`,T=l(me)`
    user-select: none;
`,vt=l.span`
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
`,yt=l(w)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,bt=l(w)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,xt=l(w)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,St=l(w)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ct=l.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,wt=l.button`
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
`,Tt=l.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Et=l.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Dt=l.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{x as RecycleView};