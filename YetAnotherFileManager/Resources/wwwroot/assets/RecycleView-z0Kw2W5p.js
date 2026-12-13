import{A as e,C as t,E as n,P as r,S as i,j as a}from"./dist-CYaT4qoF.js";import{R as o,_ as ee,h as te,k as s,y as ne}from"./scrollbars-D6wAuWGF.js";import{D as c,I as re,M as ie,b as ae,dt as oe,i as l,k as se,l as ce,st as u,u as le,w as ue}from"./dialogs-CVt4BX27.js";import{A as de,C as fe,D as pe,E as me,G as he,J as ge,O as _e,R as ve,S as d,U as ye,V as be,_ as xe,a as Se,b as Ce,c as f,d as we,f as Te,g as Ee,h as p,i as De,k as Oe,l as ke,m as Ae,n as je,o as Me,p as Ne,r as Pe,u as Fe,v as Ie,w as Le,x as Re,y as ze}from"./dragResize-BBkjm4Ce.js";import{t as Be}from"./textSearch-BaSTO2Vy.js";import{P as Ve,n as m,ot as He,r as Ue}from"./main-CZOfB9nC.js";import{A as We,C as h,Mt as Ge,Nt as Ke,U as qe,V as Je,W as Ye,at as Xe,ot as Ze,q as Qe,z as $e}from"./panel-B7GEJYAG.js";var et=o(),g=r(a()),_=t(),tt=e=>(0,_.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,_.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,_.jsx)(`path`,{d:`M4 4v6h6`})]}),nt=38;function rt({onOpenLocation:e,find:t,columns:r,mode:a,gridSize:o,iconSize:oe,showPreview:u,imageStripHeight:fe,onImageStripHeight:me,onSearchMatches:_e,selectMatchesToken:d,onShowDetails:Le,onPreviewChange:Re,platform:qe,toolbarSlot:rt,onStatusChange:ot}){let x=i(),vt=Me(`recycle`),yt=qe===`windows`,[S,kt]=(0,g.useState)([]),[C,At]=(0,g.useState)([]),[jt,Mt]=(0,g.useState)(!1),[Nt,w]=(0,g.useState)(null),[Pt,Ft]=(0,g.useState)(!0),[T,E]=(0,g.useState)(!1),[D,It]=(0,g.useState)(null),[O,Lt]=(0,g.useState)(!1),[k,A]=(0,g.useState)(()=>new Set),[Rt,zt]=(0,g.useState)(null),[j,Bt]=(0,g.useState)(()=>{let e=be(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[M,N]=(0,g.useState)(null),[P,F]=(0,g.useState)(null),[Vt,Ht]=(0,g.useState)(0),[Ut,Wt]=(0,g.useState)(600),I=Ve(fe,me),Gt=(0,g.useRef)(null),Kt=(0,g.useRef)(null),qt=(0,g.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...r.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...r.includes(`deleted`)?[`150px`]:[],...r.includes(`size`)?[`90px`]:[],...r.includes(`type`)?[`80px`]:[],`58px`].join(` `),[r]),L=(0,g.useCallback)(async()=>{Ft(!0),It(null);try{kt(await ue(O))}catch(e){It(te(e))}finally{Ft(!1)}},[O]),R=(0,g.useCallback)(async()=>{try{kt(await ue(O))}catch{}},[O]);(0,g.useEffect)(()=>{L()},[L]),(0,g.useEffect)(()=>{if(!n.available)return;let e=n.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,g.useEffect)(()=>{if(!n.available)return;let e=!0,t;return se().then(n=>{e&&!n&&(t=window.setInterval(()=>void R(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,g.useEffect)(()=>{let e=Kt.current;if(!e)return;let t=()=>Wt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,g.useEffect)(()=>{O||(At([]),Mt(!1),w(null))},[O]),(0,g.useEffect)(()=>{A(e=>{let t=new Set(S.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[S]);let z=(0,g.useMemo)(()=>{let e=new Set(S.map(e=>e.id));return[...S,...C.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=it(e,t,j.column);return j.descending?-n:n})},[S,C,j]),B=(0,g.useMemo)(()=>!t?.open||t.query.trim().length===0?z:z.filter(e=>ge(e.name,t)||ge(e.originalPath,t)),[z,t?.open,t?.query,t?.matchCase,t?.regex]),Jt=t?.open&&t.query.trim().length>0?B.length===0:z.length===0,V=(0,g.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Yt=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,g.useMemo)(()=>u?z.filter(e=>!e.isDirectory&&e.hasContent&&he(e.name)):[],[z,u]),Xt=(0,g.useMemo)(()=>De(z,je,e=>e),[z]),Zt=(0,g.useMemo)(()=>De(H,Pe,e=>e),[H]),Qt=(0,g.useMemo)(()=>H.map(e=>e.id),[H]),U=Yt(Qt),$t=(0,g.useRef)(null);Be($t,t??null,`[data-search-block]`,_e??(()=>void 0),[z]),(0,g.useEffect)(()=>{A(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,g.useEffect)(()=>{d&&A(new Set(B.map(e=>e.id)))},[d]);let W=(0,g.useMemo)(()=>z.filter(e=>k.has(e.id)),[z,k]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),en=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&Rt){let t=z.findIndex(e=>e.id===Rt),i=z.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(z[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),zt(e.id)},q=(0,g.useCallback)(()=>A(new Set(B.map(e=>e.id))),[B]),J=B.length>0&&B.every(e=>k.has(e.id)),Y=(0,g.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){E(!0);try{let t=await ie(e);!t.ok&&!t.cancelled&&await l(s(x,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await L()}finally{E(!1)}}},[L,G,x]),tn=(0,g.useCallback)(async()=>{let e=K.map(e=>e.id);if(F(null),e.length!==0){E(!0);try{let t=await ce(e);!t.ok&&!t.cancelled&&await l(s(x,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await L()}finally{E(!1)}}},[K,L,x]),nn=async()=>{F(null),E(!0);try{let e=await le(O);!e.ok&&e.failed&&await l(s(x,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await L()}finally{E(!1)}},rn=async()=>{E(!0),w(null);try{let e=await ae();if(e.cancelled){w(`Elevation was declined — nothing was read.`);return}if(e.failed){w(`The elevated helper could not produce a report. Try again.`);return}At(e.entries),Mt(!0)}finally{E(!1)}},an=async()=>{E(!0),F(null);try{await c(),At([]),Mt(!1),w(null),await L()}finally{E(!1)}},on=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},sn=e=>{ve(e.originalPath)},cn=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),N({x:e.clientX,y:e.clientY})};(0,g.useEffect)(()=>(Se(`recycle`,k.size>0?(e,t)=>N({x:e,y:t}):null),()=>Se(`recycle`,null)),[k]),(0,g.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&F(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(A(new Set),N(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let ln=[{label:x(`restore`),icon:(0,_.jsx)(tt,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:x(`delete_permanently`),icon:(0,_.jsx)(Ge,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>F(`delete`)},{label:x(`properties`),icon:(0,_.jsx)(Qe,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&re(e.id)}},{label:x(`open_original_location`),icon:(0,_.jsx)(Ye,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&on(e)}},{label:x(`copy_original_path`),icon:(0,_.jsx)(We,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&sn(e)}},{label:x(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:x(`type`),value:x(y(X))},{label:x(`original_location`),value:X.originalPath||`—`},{label:x(`date_deleted`),value:ne(X.deleted),time:X.deleted},{label:x(`size`),value:X.isDirectory?`—`:ee(X.size)},...X.owner?[{label:x(`owner`),value:X.owner}]:[],{label:x(`status`),value:X.isOrphan?x(X.hasContent?`record_missing`:`metadata_only`):X.removable?x(`restorable`):x(`other_profile`)}]}:null,un=W.length>1?s(x,W.length,`k_1_item_selected`,`count_items_selected`):void 0,dn=(0,g.useRef)(``);(0,g.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${un??``}`;dn.current!==e&&(dn.current=e,Re?.(Z,un))},[Z,un,Re]);let fn=Pt?x(`reading`):s(x,z.length,`k_1_item`,`count_items`)+(k.size>0?` · ${x(`count_selected`,{count:k.size})}`:``);(0,g.useEffect)(()=>{ot?.(fn)},[fn,ot]);let Q=Math.max(nt,oe+20),pn=!(t?.open&&t.query.trim().length>0)&&z.length>80,mn=Math.max(1,Math.ceil(Math.max(Ut,Q*8)/Q)),hn=pn?Math.min(Math.max(0,Math.floor(Vt/Q)-4),Math.max(0,z.length-mn)):0,gn=pn?z.slice(hn,Math.min(z.length,hn+mn+8)):z,_n=e=>(0,_.jsxs)(gt,{$checked:k.has(e.id),$columns:qt,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>en(e,t),onContextMenu:t=>cn(t,e),onDoubleClick:()=>{A(new Set([e.id])),zt(e.id),Le?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,_.jsx)(Ee,{$checked:k.has(e.id),onClick:t=>{t.stopPropagation(),V([e.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(e.id)?x(`deselect`):x(`select`),type:`button`,children:k.has(e.id)&&(0,_.jsx)(h,{size:10})}),(0,_.jsxs)(_t,{children:[(0,_.jsx)(at,{entry:e,size:oe}),(0,_.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,_.jsx)(de,{tone:`amber`,children:x(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,_.jsx)(de,{children:x(`other_profile`)})]}),r.includes(`original`)&&(0,_.jsx)(bt,{children:e.originalPath||`—`}),r.includes(`deleted`)&&(0,_.jsx)(xt,{children:ne(e.deleted)}),r.includes(`size`)&&(0,_.jsx)(St,{children:e.isDirectory?`—`:ee(e.size)}),r.includes(`type`)&&(0,_.jsx)(Ct,{children:x(y(e))}),(0,_.jsxs)(wt,{children:[e.removable&&!e.isOrphan&&(0,_.jsx)(Tt,{onClick:t=>{t.stopPropagation(),ie([e.id]).then(L)},title:x(`restore_to_its_original_folder`),type:`button`,children:(0,_.jsx)(tt,{})}),e.removable&&(0,_.jsx)(Tt,{$danger:!0,onClick:t=>{t.stopPropagation(),A(new Set([e.id])),F(`delete`)},title:e.isOrphan&&!e.hasContent?x(`remove_the_leftover_record`):x(`delete_permanently`),type:`button`,children:(0,_.jsx)(Ge,{size:13})})]})]},e.id),vn=e=>(0,_.jsx)(st,{entry:e,gridSize:o,onMenu:t=>cn(t,e),onSelect:t=>en(e,t),onShow:()=>{A(new Set([e.id])),zt(e.id),Le?.()},selected:k.has(e.id)},e.id);return(0,_.jsxs)(ct,{ref:Gt,onContextMenu:e=>cn(e),children:[rt&&(0,et.createPortal)((0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(Ue,{}),(0,_.jsx)(lt,{$on:O,onClick:()=>Lt(e=>!e),title:x(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,_.jsx)(Je,{size:16})}),O&&yt&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(m,{disabled:T||jt,onClick:()=>void rn(),title:x(jt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,_.jsx)(Xe,{size:16})}),jt&&C.length>0&&(0,_.jsx)(ut,{disabled:T,onClick:()=>F(`purge`),title:x(`delete_every_orphan`),type:`button`,children:(0,_.jsx)($e,{size:16})})]}),(0,_.jsx)(m,{disabled:T||G.length===0,onClick:()=>void Y(),title:x(`restore`),type:`button`,children:(0,_.jsx)(tt,{height:16,width:16})}),(0,_.jsx)(ut,{disabled:T||K.length===0,onClick:()=>F(`delete`),title:x(`delete`),type:`button`,children:(0,_.jsx)(Ge,{size:16})}),(0,_.jsx)(ut,{disabled:T||z.length===0,onClick:()=>F(`empty`),title:x(`empty`),type:`button`,children:(0,_.jsx)(Ke,{size:16})}),vt.available&&(0,_.jsx)(m,{onClick:e=>vt.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,_.jsx)(Ze,{size:16})})]}),rt),Nt&&(0,_.jsx)(Dt,{children:Nt}),D&&(0,_.jsx)(Ot,{children:D}),!D&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(Et,{ref:$t,children:a===`grid`?(0,_.jsxs)(ke,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[z.length>0&&(0,_.jsxs)(Ae,{children:[(0,_.jsx)(p,{$checked:J,$partial:!J&&k.size>0,"aria-label":x(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?A(new Set):q()},title:x(J?`select_none`:`select_all`),type:`button`,children:J?(0,_.jsx)(h,{size:10}):k.size>0?(0,_.jsx)(f,{}):null}),(0,_.jsx)(`span`,{children:x(J?`select_none`:`select_all`)})]}),!Pt&&Jt&&(0,_.jsx)(Ot,{children:t?.open&&t.query.trim().length>0?x(`no_matching_items`):x(`the_recycle_bin_is_empty`)}),Xt.map(e=>{let t=e.items.map(e=>e.id),n=Yt(t);return(0,_.jsxs)(Ne,{children:[(0,_.jsxs)(we,{children:[(0,_.jsx)(p,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?x(`select_none`):x(`select_all`),onClick:()=>V(t),title:n.checked?x(`select_none`):x(`select_all`),type:`button`,children:n.checked?(0,_.jsx)(h,{size:10}):n.partial?(0,_.jsx)(f,{}):null}),x(e.label),(0,_.jsx)(Fe,{children:e.items.length}),(0,_.jsx)(Te,{})]}),(0,_.jsx)(pe,{$size:o,children:e.items.map(vn)})]},e.id)})]}):(0,_.jsxs)(dt,{children:[(0,_.jsxs)(ft,{$columns:qt,children:[(0,_.jsx)(p,{$checked:J,$partial:!J&&k.size>0,onClick:()=>J?A(new Set):q(),title:x(J?`select_none`:`select_all`),type:`button`,children:J?(0,_.jsx)(h,{size:10}):k.size>0&&(0,_.jsx)(f,{})}),(0,_.jsxs)(b,{onClick:()=>$(`name`),type:`button`,children:[x(`name`),v(j,`name`)]}),r.includes(`original`)&&(0,_.jsxs)(b,{onClick:()=>$(`original`),type:`button`,children:[x(`original_location`),v(j,`original`)]}),r.includes(`deleted`)&&(0,_.jsxs)(b,{onClick:()=>$(`deleted`),type:`button`,children:[x(`date_deleted`),v(j,`deleted`)]}),r.includes(`size`)&&(0,_.jsxs)(b,{onClick:()=>$(`size`),type:`button`,children:[x(`size`),v(j,`size`)]}),r.includes(`type`)&&(0,_.jsxs)(b,{onClick:()=>$(`type`),type:`button`,children:[x(`type`),v(j,`type`)]}),(0,_.jsx)(`span`,{})]}),(0,_.jsxs)(pt,{onScroll:e=>Ht(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:Kt,children:[!Pt&&Jt&&(0,_.jsx)(Ot,{children:t?.open&&t.query.trim().length>0?x(`no_matching_items`):x(`the_recycle_bin_is_empty`)}),pn?(0,_.jsx)(mt,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:z.length*Q},children:(0,_.jsx)(ht,{style:{transform:`translateY(${hn*Q}px)`},children:gn.map(_n)})}):gn.map(_n)]})]})}),u&&a===`list`&&H.length>0&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(xe,{onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:x(`drag_to_resize_double_click_to_reset`)}),(0,_.jsxs)(Ie,{style:{height:I.height},children:[(0,_.jsxs)(Ce,{children:[Qt.length>0&&(0,_.jsx)(p,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?x(`select_none`):x(`select_all`),onClick:e=>{e.stopPropagation(),V(Qt)},title:U.checked?x(`select_none`):x(`select_all`),type:`button`,children:U.checked?(0,_.jsx)(h,{size:10}):U.partial?(0,_.jsx)(f,{}):null}),x(`preview`),(0,_.jsx)(ze,{children:H.length})]}),(0,_.jsx)(ke,{children:Zt.map(e=>{let t=e.items.map(e=>e.id),n=Yt(t);return(0,_.jsxs)(Ne,{children:[(0,_.jsxs)(we,{children:[(0,_.jsx)(p,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?x(`select_none`):x(`select_all`),onClick:()=>V(t),title:n.checked?x(`select_none`):x(`select_all`),type:`button`,children:n.checked?(0,_.jsx)(h,{size:10}):n.partial?(0,_.jsx)(f,{}):null}),x(e.label),(0,_.jsx)(Fe,{children:e.items.length}),(0,_.jsx)(Te,{})]}),(0,_.jsx)(pe,{$size:o,children:e.items.map(vn)})]},e.id)})})]})]})]}),M&&(0,_.jsx)(Oe,{items:ln,onClose:()=>N(null),x:M.x,y:M.y}),(0,_.jsx)(He,{confirmLabel:x(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?s(x,z.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?x(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):s(x,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?nn():P===`purge`?an():tn()},open:P!==null,title:x(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Bt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return ye(`yafm.recycle.sort`,n),n})}}function it(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return y(e).localeCompare(y(t),void 0,{sensitivity:`base`})}}function v(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function y(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function at({entry:e,size:t=18}){let n=u(e.originalPath,e.isDirectory,t>32);return(0,_.jsx)(yt,{$size:t,children:n?(0,_.jsx)(`img`,{alt:``,height:t,src:n,width:t}):e.isDirectory?(0,_.jsx)(Ye,{size:t}):(0,_.jsx)(qe,{size:t})})}function ot(e){let[t,n]=(0,g.useState)(!1);return(0,g.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function st({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:a}){let o=(0,g.useRef)(null),ee=ot(o),[te,s]=(0,g.useState)(!1),ne=!e.isDirectory&&e.hasContent&&ee?e.contentPath||e.originalPath:null,c=oe(ne,192,e.deleted),re=c!==null&&!te;return(0,_.jsxs)(Re,{$busy:!1,$current:!1,$dim:!1,$image:re,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:a,onDoubleClick:i,ref:o,title:e.originalPath||e.name,children:[(0,_.jsx)(Le,{children:re?(0,_.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>s(!0),src:c}):(0,_.jsx)(fe,{children:(0,_.jsx)(at,{entry:e,size:_e(t)})})}),(0,_.jsx)(vt,{children:(0,_.jsx)(me,{children:e.name})})]})}var ct=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,lt=e(m)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,ut=e(m)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,dt=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ft=e.div`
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
`,b=e.button`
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
`,pt=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,mt=e.div`
    position: relative;
`,ht=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,gt=e.div`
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
`,x=e.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_t=e(x)`
    display: flex;
    align-items: center;
    gap: 9px;
`,vt=e(d)`
    user-select: none;
`,yt=e.span`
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
`,bt=e(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,xt=e(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,St=e(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ct=e(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,wt=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Tt=e.button`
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
`,Et=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Dt=e.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Ot=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{rt as RecycleView};