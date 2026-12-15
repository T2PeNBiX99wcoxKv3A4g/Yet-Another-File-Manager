import{D as e,G as t,J as n,Lt as r,P as i,Rt as ee,Sn as a,U as te,Z as ne,dn as o,lt as re,mn as s,q as c,un as ie,ut as ae,vn as l,yn as u}from"./panel-CuJdu0_t.js";import{A as oe,At as se,B as ce,C as le,D as ue,E as de,Et as fe,F as d,H as pe,I as me,L as he,M as ge,N as _e,O as ve,Ot as ye,P as be,R as xe,S as f,T as Se,U as p,Vt as m,Xt as Ce,b as we,it as Te,j as Ee,k as h,w as De}from"./scrollbars-64j_7wAh.js";import{E as Oe,F as ke,O as Ae,S as je,a as Me,dt as Ne,j as Pe,o as Fe,st as Ie,v as Le}from"./files-Co98WT_u.js";import{C as Re,T as ze,n as g,r as Be}from"./main-CTFJV0ET.js";import{a as Ve,c as He,i as Ue,l as We,n as Ge,r as Ke,s as qe,t as Je}from"./grouping-B7MWTERS.js";import{a as Ye,l as Xe,r as Ze}from"./storage-Bw09vLxq.js";import{t as Qe}from"./textSearch-Ba3t-SpE.js";var $e=Ce(),_=a(u()),v=o(),et=e=>(0,v.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,v.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,v.jsx)(`path`,{d:`M4 4v6h6`})]}),tt=38,nt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),rt=new Intl.Collator(void 0,{sensitivity:`base`});function y({onOpenLocation:a,find:o,columns:c,mode:l,gridSize:u,iconSize:ce,showPreview:d,imageStripHeight:me,onImageStripHeight:he,onSearchMatches:xe,selectMatchesToken:p,onShowDetails:Ce,onPreviewChange:Ne,platform:Ie,toolbarSlot:nt,onStatusChange:rt}){let y=ie(),ct=Ve(`recycle`),S=Ie===`windows`,[C,bt]=(0,_.useState)([]),[kt,At]=(0,_.useState)([]),[jt,Mt]=(0,_.useState)(!1),[Nt,T]=(0,_.useState)(null),[Pt,Ft]=(0,_.useState)(!0),[E,D]=(0,_.useState)(!1),[It,Lt]=(0,_.useState)(null),[O,Rt]=(0,_.useState)(!1),[k,A]=(0,_.useState)(()=>new Set),[zt,Bt]=(0,_.useState)(null),[j,Vt]=(0,_.useState)(()=>{let e=Ze(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Ht,M]=(0,_.useState)(null),[N,P]=(0,_.useState)(null),[Ut,Wt]=(0,_.useState)(0),[Gt,Kt]=(0,_.useState)(600),F=we(me,he),qt=(0,_.useRef)(null),Jt=(0,_.useRef)(null),Yt=(0,_.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...c.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...c.includes(`deleted`)?[`150px`]:[],...c.includes(`size`)?[`90px`]:[],...c.includes(`type`)?[`80px`]:[],`58px`].join(` `),[c]),I=(0,_.useCallback)(async()=>{Ft(!0),Lt(null);try{bt(await je(O))}catch(e){Lt(fe(e))}finally{Ft(!1)}},[O]),L=(0,_.useCallback)(async()=>{try{bt(await je(O))}catch{}},[O]);(0,_.useEffect)(()=>{I()},[I]),(0,_.useEffect)(()=>{if(!s.available)return;let e=s.on(e=>{e.type===`recycle.changed`&&L()}),t=()=>void L();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[L]),(0,_.useEffect)(()=>{if(!s.available)return;let e=!0,t;return Ae().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||L()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[L]),(0,_.useEffect)(()=>{let e=Jt.current;if(!e)return;let t=()=>Kt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,_.useEffect)(()=>{O||(At([]),Mt(!1),T(null))},[O]),(0,_.useEffect)(()=>{A(e=>{let t=new Set(C.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[C]);let R=(0,_.useMemo)(()=>{let e=new Set(C.map(e=>e.id)),t=[...C,...kt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,it(e,j.column));return t.sort((e,t)=>{let r=at(n.get(e),n.get(t),j.column);return j.descending?-r:r})},[C,kt,j]),z=(0,_.useMemo)(()=>!o?.open||o.query.trim().length===0?R:R.filter(e=>Xe(e.name,o)||Xe(e.originalPath,o)),[R,o?.open,o?.query,o?.matchCase,o?.regex]),Xt=o?.open&&o.query.trim().length>0?z.length===0:R.length===0,B=(0,_.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),V=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,_.useMemo)(()=>d?R.filter(e=>!e.isDirectory&&e.hasContent&&We(e.name)):[],[R,d]),Zt=(0,_.useMemo)(()=>Ke(R,Je,e=>e),[R]),Qt=(0,_.useMemo)(()=>Ke(H,Ge,e=>e),[H]),$t=(0,_.useMemo)(()=>H.map(e=>e.id),[H]),U=V($t),en=(0,_.useRef)(null);Qe(en,o??null,`[data-search-block]`,xe??(()=>void 0),[R]),(0,_.useEffect)(()=>{A(new Set)},[o?.open,o?.query,o?.matchCase,o?.regex]),(0,_.useEffect)(()=>{p&&A(new Set(z.map(e=>e.id)))},[p]);let W=(0,_.useMemo)(()=>R.filter(e=>k.has(e.id)),[R,k]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),tn=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&zt){let t=R.findIndex(e=>e.id===zt),i=R.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(R[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Bt(e.id)},q=(0,_.useCallback)(()=>A(new Set(z.map(e=>e.id))),[z]),J=z.length>0&&z.every(e=>k.has(e.id)),Y=(0,_.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){D(!0);try{let t=await Pe(e);!t.ok&&!t.cancelled&&await ze(m(y,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[I,G,y]),nn=(0,_.useCallback)(async()=>{let e=K.map(e=>e.id);if(P(null),e.length!==0){D(!0);try{let t=await Me(e);!t.ok&&!t.cancelled&&await ze(m(y,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[K,I,y]),rn=async()=>{P(null),D(!0);try{let e=await Fe(O);!e.ok&&e.failed&&await ze(m(y,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await I()}finally{D(!1)}},an=async()=>{D(!0),T(null);try{let e=await Le();if(e.cancelled){T(`Elevation was declined — nothing was read.`);return}if(e.failed){T(`The elevated helper could not produce a report. Try again.`);return}At(e.entries),Mt(!0)}finally{D(!1)}},on=async()=>{D(!0),P(null);try{await Oe(),At([]),Mt(!1),T(null),await I()}finally{D(!1)}},sn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));a(t>0?e.originalPath.slice(0,t):e.originalPath)},cn=e=>{He(e.originalPath)},ln=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),M({x:e.clientX,y:e.clientY})};(0,_.useEffect)(()=>(Ue(`recycle`,k.size>0?(e,t)=>M({x:e,y:t}):null),()=>Ue(`recycle`,null)),[k]),(0,_.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&P(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(A(new Set),M(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let un=[{label:y(`restore`),icon:(0,v.jsx)(et,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:y(`delete_permanently`),icon:(0,v.jsx)(r,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>P(`delete`)},{label:y(`properties`),icon:(0,v.jsx)(ne,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&ke(e.id)}},{label:y(`open_original_location`),icon:(0,v.jsx)(n,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&sn(e)}},{label:y(`copy_original_path`),icon:(0,v.jsx)(i,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&cn(e)}},{label:y(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:y(`type`),value:y(ot(X))},{label:y(`original_location`),value:X.originalPath||`—`},{label:y(`date_deleted`),value:se(X.deleted),time:X.deleted},{label:y(`size`),value:X.isDirectory?`—`:ye(X.size)},...X.owner?[{label:y(`owner`),value:X.owner}]:[],{label:y(`status`),value:X.isOrphan?y(X.hasContent?`record_missing`:`metadata_only`):X.removable?y(`restorable`):y(`other_profile`)}]}:null,dn=W.length>1?m(y,W.length,`k_1_item_selected`,`count_items_selected`):void 0,fn=(0,_.useRef)(``);(0,_.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${dn??``}`;fn.current!==e&&(fn.current=e,Ne?.(Z,dn))},[Z,dn,Ne]);let pn=Pt?y(`reading`):m(y,R.length,`k_1_item`,`count_items`)+(k.size>0?` · ${y(`count_selected`,{count:k.size})}`:``);(0,_.useEffect)(()=>{rt?.(pn)},[pn,rt]);let Q=Math.max(tt,ce+20),mn=!(o?.open&&o.query.trim().length>0)&&R.length>80,hn=Math.max(1,Math.ceil(Math.max(Gt,Q*8)/Q)),gn=mn?Math.min(Math.max(0,Math.floor(Ut/Q)-4),Math.max(0,R.length-hn)):0,_n=mn?R.slice(gn,Math.min(R.length,gn+hn+8)):R,vn=t=>(0,v.jsxs)(vt,{$checked:k.has(t.id),$columns:Yt,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>tn(t,e),onContextMenu:e=>ln(e,t),onDoubleClick:()=>{A(new Set([t.id])),Bt(t.id),Ce?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,v.jsx)(oe,{$checked:k.has(t.id),onClick:e=>{e.stopPropagation(),B([t.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(t.id)?y(`deselect`):y(`select`),type:`button`,children:k.has(t.id)&&(0,v.jsx)(e,{size:10})}),(0,v.jsxs)(yt,{children:[(0,v.jsx)(st,{entry:t,size:ce}),(0,v.jsx)(`span`,{children:t.name}),t.isOrphan&&(0,v.jsx)(Te,{tone:`amber`,children:y(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,v.jsx)(Te,{children:y(`other_profile`)})]}),c.includes(`original`)&&(0,v.jsx)(xt,{children:t.originalPath||`—`}),c.includes(`deleted`)&&(0,v.jsx)(St,{children:se(t.deleted)}),c.includes(`size`)&&(0,v.jsx)(Ct,{children:t.isDirectory?`—`:ye(t.size)}),c.includes(`type`)&&(0,v.jsx)(wt,{children:y(ot(t))}),(0,v.jsxs)(Tt,{children:[t.removable&&!t.isOrphan&&(0,v.jsx)(Et,{onClick:e=>{e.stopPropagation(),Pe([t.id]).then(I)},title:y(`restore_to_its_original_folder`),type:`button`,children:(0,v.jsx)(et,{})}),t.removable&&(0,v.jsx)(Et,{$danger:!0,onClick:e=>{e.stopPropagation(),A(new Set([t.id])),P(`delete`)},title:t.isOrphan&&!t.hasContent?y(`remove_the_leftover_record`):y(`delete_permanently`),type:`button`,children:(0,v.jsx)(r,{size:13})})]})]},t.id),yn=e=>(0,v.jsx)(lt,{entry:e,gridSize:u,onMenu:t=>ln(t,e),onSelect:t=>tn(e,t),onShow:()=>{A(new Set([e.id])),Bt(e.id),Ce?.()},selected:k.has(e.id)},e.id);return(0,v.jsxs)(ut,{ref:qt,onContextMenu:e=>ln(e),children:[nt&&(0,$e.createPortal)((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Be,{}),(0,v.jsx)(dt,{$on:O,onClick:()=>Rt(e=>!e),title:y(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,v.jsx)(t,{size:16})}),O&&S&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(g,{disabled:E||jt,onClick:()=>void an(),title:y(jt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,v.jsx)(re,{size:16})}),jt&&kt.length>0&&(0,v.jsx)(ft,{disabled:E,onClick:()=>P(`purge`),title:y(`delete_every_orphan`),type:`button`,children:(0,v.jsx)(te,{size:16})})]}),(0,v.jsx)(g,{disabled:E||G.length===0,onClick:()=>void Y(),title:y(`restore`),type:`button`,children:(0,v.jsx)(et,{height:16,width:16})}),(0,v.jsx)(ft,{disabled:E||K.length===0,onClick:()=>P(`delete`),title:y(`delete`),type:`button`,children:(0,v.jsx)(r,{size:16})}),(0,v.jsx)(ft,{disabled:E||R.length===0,onClick:()=>P(`empty`),title:y(`empty`),type:`button`,children:(0,v.jsx)(ee,{size:16})}),ct.available&&(0,v.jsx)(g,{onClick:e=>ct.open(e.clientX,e.clientY),title:y(`selection_menu`),type:`button`,children:(0,v.jsx)(ae,{size:16})})]}),nt),Nt&&(0,v.jsx)(Ot,{children:Nt}),It&&(0,v.jsx)(w,{children:It}),!It&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Dt,{ref:en,children:l===`grid`?(0,v.jsxs)(le,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[R.length>0&&(0,v.jsxs)(ve,{children:[(0,v.jsx)(h,{$checked:J,$partial:!J&&k.size>0,"aria-label":y(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?A(new Set):q()},title:y(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):k.size>0?(0,v.jsx)(f,{}):null}),(0,v.jsx)(`span`,{children:y(J?`select_none`:`select_all`)})]}),!Pt&&Xt&&(0,v.jsx)(w,{children:o?.open&&o.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),Zt.map(t=>{let n=t.items.map(e=>e.id),r=V(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Se,{children:[(0,v.jsx)(h,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?y(`select_none`):y(`select_all`),onClick:()=>B(n),title:r.checked?y(`select_none`):y(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),y(t.label),(0,v.jsx)(De,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(pe,{$size:u,children:t.items.map(yn)})]},t.id)})]}):(0,v.jsxs)(pt,{children:[(0,v.jsxs)(mt,{$columns:Yt,children:[(0,v.jsx)(h,{$checked:J,$partial:!J&&k.size>0,onClick:()=>J?A(new Set):q(),title:y(J?`select_none`:`select_all`),type:`button`,children:J?(0,v.jsx)(e,{size:10}):k.size>0&&(0,v.jsx)(f,{})}),(0,v.jsxs)(x,{onClick:()=>$(`name`),type:`button`,children:[y(`name`),b(j,`name`)]}),c.includes(`original`)&&(0,v.jsxs)(x,{onClick:()=>$(`original`),type:`button`,children:[y(`original_location`),b(j,`original`)]}),c.includes(`deleted`)&&(0,v.jsxs)(x,{onClick:()=>$(`deleted`),type:`button`,children:[y(`date_deleted`),b(j,`deleted`)]}),c.includes(`size`)&&(0,v.jsxs)(x,{onClick:()=>$(`size`),type:`button`,children:[y(`size`),b(j,`size`)]}),c.includes(`type`)&&(0,v.jsxs)(x,{onClick:()=>$(`type`),type:`button`,children:[y(`type`),b(j,`type`)]}),(0,v.jsx)(`span`,{})]}),(0,v.jsxs)(ht,{onScroll:e=>Wt(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:Jt,children:[!Pt&&Xt&&(0,v.jsx)(w,{children:o?.open&&o.query.trim().length>0?y(`no_matching_items`):y(`the_recycle_bin_is_empty`)}),mn?(0,v.jsx)(gt,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:R.length*Q},children:(0,v.jsx)(_t,{style:{transform:`translateY(${gn*Q}px)`},children:_n.map(vn)})}):_n.map(vn)]})]})}),d&&l===`list`&&H.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Ee,{onDoubleClick:F.reset,onPointerDown:F.onPointerDown,onPointerMove:F.onPointerMove,onPointerUp:F.onPointerUp,title:y(`drag_to_resize_double_click_to_reset`)}),(0,v.jsxs)(ge,{style:{height:F.height},children:[(0,v.jsxs)(be,{children:[$t.length>0&&(0,v.jsx)(h,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?y(`select_none`):y(`select_all`),onClick:e=>{e.stopPropagation(),B($t)},title:U.checked?y(`select_none`):y(`select_all`),type:`button`,children:U.checked?(0,v.jsx)(e,{size:10}):U.partial?(0,v.jsx)(f,{}):null}),y(`preview`),(0,v.jsx)(_e,{children:H.length})]}),(0,v.jsx)(le,{children:Qt.map(t=>{let n=t.items.map(e=>e.id),r=V(n);return(0,v.jsxs)(ue,{children:[(0,v.jsxs)(Se,{children:[(0,v.jsx)(h,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?y(`select_none`):y(`select_all`),onClick:()=>B(n),title:r.checked?y(`select_none`):y(`select_all`),type:`button`,children:r.checked?(0,v.jsx)(e,{size:10}):r.partial?(0,v.jsx)(f,{}):null}),y(t.label),(0,v.jsx)(De,{children:t.items.length}),(0,v.jsx)(de,{})]}),(0,v.jsx)(pe,{$size:u,children:t.items.map(yn)})]},t.id)})})]})]})]}),Ht&&(0,v.jsx)(qe,{items:un,onClose:()=>M(null),x:Ht.x,y:Ht.y}),(0,v.jsx)(Re,{confirmLabel:y(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?m(y,R.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?y(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):m(y,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?rn():N===`purge`?on():nn()},open:N!==null,title:y(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Vt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Ye(`yafm.recycle.sort`,n),n})}}function it(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return ot(e)}}function at(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?rt.compare(String(e),String(t)):nt.compare(String(e),String(t))}function b(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function ot(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function st({entry:e,size:t=18,near:r=!0}){let i=Ie(r?e.originalPath:null,e.isDirectory,t>32);return(0,v.jsx)(bt,{$size:t,children:i?(0,v.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,v.jsx)(n,{size:t}):(0,v.jsx)(c,{size:t})})}function ct(e){let[t,n]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function lt({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:ee}){let a=(0,_.useRef)(null),te=ct(a),[ne,o]=(0,_.useState)(!1),re=!e.isDirectory&&e.hasContent&&te?e.contentPath||e.originalPath:null,s=Ne(re,192,e.deleted),c=s!==null&&!ne;return(0,v.jsxs)(d,{$busy:!1,$current:!1,$dim:!1,$image:c,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:ee,onDoubleClick:i,ref:a,title:e.originalPath||e.name,children:[(0,v.jsx)(xe,{children:c?(0,v.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:s}):(0,v.jsx)(he,{children:(0,v.jsx)(st,{entry:e,near:te,size:p(t)})})}),(0,v.jsx)(C,{children:(0,v.jsx)(ce,{children:e.name})})]})}var ut=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,dt=l(g)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,ft=l(g)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,pt=l.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,mt=l.div`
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
`,ht=l.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,gt=l.div`
    position: relative;
`,_t=l.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,vt=l.div`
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
`,yt=l(S)`
    display: flex;
    align-items: center;
    gap: 9px;
`,C=l(me)`
    user-select: none;
`,bt=l.span`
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
`,xt=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,St=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ct=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,wt=l(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Tt=l.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Et=l.button`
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
`,Dt=l.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Ot=l.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,w=l.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{y as RecycleView};