import{D as e,G as t,It as n,J as r,Lt as i,P as a,U as o,Z as ee,_n as s,bn as c,cn as te,fn as l,gn as u,ln as ne,lt as re,q as d,ut as ie}from"./panel-BdA7hLwv.js";import{A as f,C as p,D as ae,Dt as oe,E as se,F as ce,Ht as m,I as le,L as h,M as ue,N as de,O as fe,P as pe,R as me,T as he,U as ge,V as _e,W as ve,Zt as ye,at as be,j as xe,jt as Se,k as Ce,kt as we,w as Te,x as Ee,z as De}from"./scrollbars-Xjvn2h10.js";import{E as Oe,F as ke,O as Ae,S as je,a as Me,dt as Ne,j as Pe,o as Fe,st as Ie,v as Le}from"./files-VJ5wyr_b.js";import{C as Re,T as g,n as _,r as ze}from"./main-icr46b2h.js";import{a as Be,c as Ve,i as He,l as Ue,n as We,r as Ge,s as Ke,t as qe}from"./grouping-JTvu2ALL.js";import{a as Je,l as Ye,r as Xe}from"./storage-BjM9bpSD.js";import{t as Ze}from"./textSearch-DRrkhTD1.js";var Qe=ye(),v=c(s()),y=ne(),$e=e=>(0,y.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,y.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,y.jsx)(`path`,{d:`M4 4v6h6`})]}),et=38,tt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),nt=new Intl.Collator(void 0,{sensitivity:`base`});function b({onOpenLocation:s,find:c,columns:u,mode:ne,gridSize:d,iconSize:le,showPreview:h,imageStripHeight:me,onImageStripHeight:_e,onSearchMatches:ve,selectMatchesToken:ye,onShowDetails:De,onPreviewChange:Ne,platform:Ie,toolbarSlot:tt,onStatusChange:nt}){let b=te(),st=Be(`recycle`),C=Ie===`windows`,[w,yt]=(0,v.useState)([]),[kt,At]=(0,v.useState)([]),[jt,Mt]=(0,v.useState)(!1),[Nt,T]=(0,v.useState)(null),[Pt,Ft]=(0,v.useState)(!0),[E,D]=(0,v.useState)(!1),[It,Lt]=(0,v.useState)(null),[O,Rt]=(0,v.useState)(!1),[k,A]=(0,v.useState)(()=>new Set),[zt,Bt]=(0,v.useState)(null),[j,Vt]=(0,v.useState)(()=>{let e=Xe(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[Ht,M]=(0,v.useState)(null),[N,P]=(0,v.useState)(null),[Ut,Wt]=(0,v.useState)(0),[Gt,Kt]=(0,v.useState)(600),F=Ee(me,_e),qt=(0,v.useRef)(null),Jt=(0,v.useRef)(null),Yt=(0,v.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...u.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...u.includes(`deleted`)?[`150px`]:[],...u.includes(`size`)?[`90px`]:[],...u.includes(`type`)?[`80px`]:[],`58px`].join(` `),[u]),I=(0,v.useCallback)(async()=>{Ft(!0),Lt(null);try{yt(await je(O))}catch(e){Lt(oe(e))}finally{Ft(!1)}},[O]),L=(0,v.useCallback)(async()=>{try{yt(await je(O))}catch{}},[O]);(0,v.useEffect)(()=>{I()},[I]),(0,v.useEffect)(()=>{if(!l.available)return;let e=l.on(e=>{e.type===`recycle.changed`&&L()}),t=()=>void L();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[L]),(0,v.useEffect)(()=>{if(!l.available)return;let e=!0,t;return Ae().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||L()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[L]),(0,v.useEffect)(()=>{let e=Jt.current;if(!e)return;let t=()=>Kt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,v.useEffect)(()=>{O||(At([]),Mt(!1),T(null))},[O]),(0,v.useEffect)(()=>{A(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let R=(0,v.useMemo)(()=>{let e=new Set(w.map(e=>e.id)),t=[...w,...kt.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,rt(e,j.column));return t.sort((e,t)=>{let r=it(n.get(e),n.get(t),j.column);return j.descending?-r:r})},[w,kt,j]),z=(0,v.useMemo)(()=>!c?.open||c.query.trim().length===0?R:R.filter(e=>Ye(e.name,c)||Ye(e.originalPath,c)),[R,c?.open,c?.query,c?.matchCase,c?.regex]),Xt=c?.open&&c.query.trim().length>0?z.length===0:R.length===0,B=(0,v.useCallback)(e=>{A(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),Zt=e=>{let t=e.reduce((e,t)=>e+ +!!k.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},V=(0,v.useMemo)(()=>h?R.filter(e=>!e.isDirectory&&e.hasContent&&Ue(e.name)):[],[R,h]),Qt=(0,v.useMemo)(()=>Ge(R,qe,e=>e),[R]),$t=(0,v.useMemo)(()=>Ge(V,We,e=>e),[V]),en=(0,v.useMemo)(()=>V.map(e=>e.id),[V]),H=Zt(en),tn=(0,v.useRef)(null);Ze(tn,c??null,`[data-search-block]`,ve??(()=>void 0),[R]),(0,v.useEffect)(()=>{A(new Set)},[c?.open,c?.query,c?.matchCase,c?.regex]),(0,v.useEffect)(()=>{ye&&A(new Set(z.map(e=>e.id)))},[ye]);let U=(0,v.useMemo)(()=>R.filter(e=>k.has(e.id)),[R,k]),W=U.filter(e=>e.removable&&!e.isOrphan),G=U.filter(e=>e.removable),nn=(e,t)=>{let n=t.ctrlKey||t.metaKey;A(r=>{if(t.shiftKey&&zt){let t=R.findIndex(e=>e.id===zt),i=R.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(R[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Bt(e.id)},K=(0,v.useCallback)(()=>A(new Set(z.map(e=>e.id))),[z]),q=z.length>0&&z.every(e=>k.has(e.id)),J=(0,v.useCallback)(async()=>{let e=W.map(e=>e.id);if(e.length!==0){D(!0);try{let t=await Pe(e);!t.ok&&!t.cancelled&&await g(m(b,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[I,W,b]),rn=(0,v.useCallback)(async()=>{let e=G.map(e=>e.id);if(P(null),e.length!==0){D(!0);try{let t=await Me(e);!t.ok&&!t.cancelled&&await g(m(b,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),A(new Set),await I()}finally{D(!1)}}},[G,I,b]),an=async()=>{P(null),D(!0);try{let e=await Fe(O);!e.ok&&e.failed&&await g(m(b,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),A(new Set),await I()}finally{D(!1)}},on=async()=>{D(!0),T(null);try{let e=await Le();if(e.cancelled){T(`Elevation was declined — nothing was read.`);return}if(e.failed){T(`The elevated helper could not produce a report. Try again.`);return}At(e.entries),Mt(!0)}finally{D(!1)}},sn=async()=>{D(!0),P(null);try{await Oe(),At([]),Mt(!1),T(null),await I()}finally{D(!1)}},cn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));s(t>0?e.originalPath.slice(0,t):e.originalPath)},ln=e=>{Ve(e.originalPath)},un=(e,t)=>{e.preventDefault(),t&&!k.has(t.id)&&A(new Set([t.id])),M({x:e.clientX,y:e.clientY})};(0,v.useEffect)(()=>(He(`recycle`,k.size>0?(e,t)=>M({x:e,y:t}):null),()=>He(`recycle`,null)),[k]),(0,v.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),K()):e.key===`delete`?(e.preventDefault(),G.length>0&&P(`delete`)):e.key===`Enter`&&W.length>0?(e.preventDefault(),J()):e.key===`Escape`&&(A(new Set),M(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[G.length,W.length,J,K]);let dn=[{label:b(`restore`),icon:(0,y.jsx)($e,{width:14,height:14}),disabled:W.length===0,onSelect:()=>void J()},{label:b(`delete_permanently`),icon:(0,y.jsx)(n,{size:14}),danger:!0,disabled:G.length===0,onSelect:()=>P(`delete`)},{label:b(`properties`),icon:(0,y.jsx)(ee,{size:14}),disabled:U.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=U;e&&ke(e.id)}},{label:b(`open_original_location`),icon:(0,y.jsx)(r,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&cn(e)}},{label:b(`copy_original_path`),icon:(0,y.jsx)(a,{size:14}),disabled:U.length!==1,onSelect:()=>{let[e]=U;e&&ln(e)}},{label:b(`select_all`),separatorBefore:!0,onSelect:K}],Y=U.length>0?U[0]:null,X=Y?{name:Y.name,path:Y.contentPath||Y.originalPath,isDirectory:Y.isDirectory,size:Y.size,modified:Y.deleted,fields:[{label:b(`type`),value:b(at(Y))},{label:b(`original_location`),value:Y.originalPath||`—`},{label:b(`date_deleted`),value:Se(Y.deleted),time:Y.deleted},{label:b(`size`),value:Y.isDirectory?`—`:we(Y.size)},...Y.owner?[{label:b(`owner`),value:Y.owner}]:[],{label:b(`status`),value:Y.isOrphan?b(Y.hasContent?`record_missing`:`metadata_only`):Y.removable?b(`restorable`):b(`other_profile`)}]}:null,fn=U.length>1?m(b,U.length,`k_1_item_selected`,`count_items_selected`):void 0,pn=(0,v.useRef)(``);(0,v.useEffect)(()=>{let e=`${X?.path??``}|${X?.modified??0}|${fn??``}`;pn.current!==e&&(pn.current=e,Ne?.(X,fn))},[X,fn,Ne]);let mn=Pt?b(`reading`):m(b,R.length,`k_1_item`,`count_items`)+(k.size>0?` · ${b(`count_selected`,{count:k.size})}`:``);(0,v.useEffect)(()=>{nt?.(mn)},[mn,nt]);let Z=Math.max(et,le+20),hn=!(c?.open&&c.query.trim().length>0)&&R.length>80,gn=Math.max(1,Math.ceil(Math.max(Gt,Z*8)/Z)),Q=hn?Math.min(Math.max(0,Math.floor(Ut/Z)-4),Math.max(0,R.length-gn)):0,_n=hn?R.slice(Q,Math.min(R.length,Q+gn+8)):R,vn=t=>(0,y.jsxs)(_t,{$checked:k.has(t.id),$columns:Yt,$height:Z,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>nn(t,e),onContextMenu:e=>un(e,t),onDoubleClick:()=>{A(new Set([t.id])),Bt(t.id),De?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,y.jsx)(xe,{$checked:k.has(t.id),onClick:e=>{e.stopPropagation(),B([t.id])},onDoubleClick:e=>e.stopPropagation(),title:k.has(t.id)?b(`deselect`):b(`select`),type:`button`,children:k.has(t.id)&&(0,y.jsx)(e,{size:10})}),(0,y.jsxs)(vt,{children:[(0,y.jsx)(ot,{entry:t,size:le}),(0,y.jsx)(`span`,{children:t.name}),t.isOrphan&&(0,y.jsx)(be,{tone:`amber`,children:b(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,y.jsx)(be,{children:b(`other_profile`)})]}),u.includes(`original`)&&(0,y.jsx)(bt,{children:t.originalPath||`—`}),u.includes(`deleted`)&&(0,y.jsx)(xt,{children:Se(t.deleted)}),u.includes(`size`)&&(0,y.jsx)(St,{children:t.isDirectory?`—`:we(t.size)}),u.includes(`type`)&&(0,y.jsx)(Ct,{children:b(at(t))}),(0,y.jsxs)(wt,{children:[t.removable&&!t.isOrphan&&(0,y.jsx)(Tt,{onClick:e=>{e.stopPropagation(),Pe([t.id]).then(I)},title:b(`restore_to_its_original_folder`),type:`button`,children:(0,y.jsx)($e,{})}),t.removable&&(0,y.jsx)(Tt,{$danger:!0,onClick:e=>{e.stopPropagation(),A(new Set([t.id])),P(`delete`)},title:t.isOrphan&&!t.hasContent?b(`remove_the_leftover_record`):b(`delete_permanently`),type:`button`,children:(0,y.jsx)(n,{size:13})})]})]},t.id),yn=e=>(0,y.jsx)(ct,{entry:e,gridSize:d,onMenu:t=>un(t,e),onSelect:t=>nn(e,t),onShow:()=>{A(new Set([e.id])),Bt(e.id),De?.()},selected:k.has(e.id)},e.id);return(0,y.jsxs)(lt,{ref:qt,onContextMenu:e=>un(e),children:[tt&&(0,Qe.createPortal)((0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(ze,{}),(0,y.jsx)(ut,{$on:O,onClick:()=>Rt(e=>!e),title:b(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,y.jsx)(t,{size:16})}),O&&C&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(_,{disabled:E||jt,onClick:()=>void on(),title:b(jt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,y.jsx)(re,{size:16})}),jt&&kt.length>0&&(0,y.jsx)(dt,{disabled:E,onClick:()=>P(`purge`),title:b(`delete_every_orphan`),type:`button`,children:(0,y.jsx)(o,{size:16})})]}),(0,y.jsx)(_,{disabled:E||W.length===0,onClick:()=>void J(),title:b(`restore`),type:`button`,children:(0,y.jsx)($e,{height:16,width:16})}),(0,y.jsx)(dt,{disabled:E||G.length===0,onClick:()=>P(`delete`),title:b(`delete`),type:`button`,children:(0,y.jsx)(n,{size:16})}),(0,y.jsx)(dt,{disabled:E||R.length===0,onClick:()=>P(`empty`),title:b(`empty`),type:`button`,children:(0,y.jsx)(i,{size:16})}),st.available&&(0,y.jsx)(_,{onClick:e=>st.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,y.jsx)(ie,{size:16})})]}),tt),Nt&&(0,y.jsx)(Dt,{children:Nt}),It&&(0,y.jsx)(Ot,{children:It}),!It&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(Et,{ref:tn,children:ne===`grid`?(0,y.jsxs)(Te,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},children:[R.length>0&&(0,y.jsxs)(Ce,{children:[(0,y.jsx)(f,{$checked:q,$partial:!q&&k.size>0,"aria-label":b(q?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),q?A(new Set):K()},title:b(q?`select_none`:`select_all`),type:`button`,children:q?(0,y.jsx)(e,{size:10}):k.size>0?(0,y.jsx)(p,{}):null}),(0,y.jsx)(`span`,{children:b(q?`select_none`:`select_all`)})]}),!Pt&&Xt&&(0,y.jsx)(Ot,{children:c?.open&&c.query.trim().length>0?b(`no_matching_items`):b(`the_recycle_bin_is_empty`)}),Qt.map(t=>{let n=t.items.map(e=>e.id),r=Zt(n);return(0,y.jsxs)(fe,{children:[(0,y.jsxs)(se,{children:[(0,y.jsx)(f,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?b(`select_none`):b(`select_all`),onClick:()=>B(n),title:r.checked?b(`select_none`):b(`select_all`),type:`button`,children:r.checked?(0,y.jsx)(e,{size:10}):r.partial?(0,y.jsx)(p,{}):null}),b(t.label),(0,y.jsx)(he,{children:t.items.length}),(0,y.jsx)(ae,{})]}),(0,y.jsx)(ge,{$size:d,children:t.items.map(yn)})]},t.id)})]}):(0,y.jsxs)(ft,{children:[(0,y.jsxs)(pt,{$columns:Yt,children:[(0,y.jsx)(f,{$checked:q,$partial:!q&&k.size>0,onClick:()=>q?A(new Set):K(),title:b(q?`select_none`:`select_all`),type:`button`,children:q?(0,y.jsx)(e,{size:10}):k.size>0&&(0,y.jsx)(p,{})}),(0,y.jsxs)(S,{onClick:()=>$(`name`),type:`button`,children:[b(`name`),x(j,`name`)]}),u.includes(`original`)&&(0,y.jsxs)(S,{onClick:()=>$(`original`),type:`button`,children:[b(`original_location`),x(j,`original`)]}),u.includes(`deleted`)&&(0,y.jsxs)(S,{onClick:()=>$(`deleted`),type:`button`,children:[b(`date_deleted`),x(j,`deleted`)]}),u.includes(`size`)&&(0,y.jsxs)(S,{onClick:()=>$(`size`),type:`button`,children:[b(`size`),x(j,`size`)]}),u.includes(`type`)&&(0,y.jsxs)(S,{onClick:()=>$(`type`),type:`button`,children:[b(`type`),x(j,`type`)]}),(0,y.jsx)(`span`,{})]}),(0,y.jsxs)(mt,{onScroll:e=>Wt(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&A(new Set)},ref:Jt,children:[!Pt&&Xt&&(0,y.jsx)(Ot,{children:c?.open&&c.query.trim().length>0?b(`no_matching_items`):b(`the_recycle_bin_is_empty`)}),hn?(0,y.jsx)(ht,{onClick:e=>{e.target===e.currentTarget&&A(new Set)},style:{height:R.length*Z},children:(0,y.jsx)(gt,{style:{transform:`translateY(${Q*Z}px)`},children:_n.map(vn)})}):_n.map(vn)]})]})}),h&&ne===`list`&&V.length>0&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(ue,{onDoubleClick:F.reset,onPointerDown:F.onPointerDown,onPointerMove:F.onPointerMove,onPointerUp:F.onPointerUp,title:b(`drag_to_resize_double_click_to_reset`)}),(0,y.jsxs)(de,{style:{height:F.height},children:[(0,y.jsxs)(ce,{children:[en.length>0&&(0,y.jsx)(f,{$checked:H.checked,$partial:H.partial,"aria-label":H.checked?b(`select_none`):b(`select_all`),onClick:e=>{e.stopPropagation(),B(en)},title:H.checked?b(`select_none`):b(`select_all`),type:`button`,children:H.checked?(0,y.jsx)(e,{size:10}):H.partial?(0,y.jsx)(p,{}):null}),b(`preview`),(0,y.jsx)(pe,{children:V.length})]}),(0,y.jsx)(Te,{children:$t.map(t=>{let n=t.items.map(e=>e.id),r=Zt(n);return(0,y.jsxs)(fe,{children:[(0,y.jsxs)(se,{children:[(0,y.jsx)(f,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?b(`select_none`):b(`select_all`),onClick:()=>B(n),title:r.checked?b(`select_none`):b(`select_all`),type:`button`,children:r.checked?(0,y.jsx)(e,{size:10}):r.partial?(0,y.jsx)(p,{}):null}),b(t.label),(0,y.jsx)(he,{children:t.items.length}),(0,y.jsx)(ae,{})]}),(0,y.jsx)(ge,{$size:d,children:t.items.map(yn)})]},t.id)})})]})]})]}),Ht&&(0,y.jsx)(Ke,{items:dn,onClose:()=>M(null),x:Ht.x,y:Ht.y}),(0,y.jsx)(Re,{confirmLabel:b(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?m(b,R.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?b(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):m(b,G.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?an():N===`purge`?sn():rn()},open:N!==null,title:b(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Vt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Je(`yafm.recycle.sort`,n),n})}}function rt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return at(e)}}function it(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?nt.compare(String(e),String(t)):tt.compare(String(e),String(t))}function x(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function at(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function ot({entry:e,size:t=18,near:n=!0}){let i=Ie(n?e.originalPath:null,e.isDirectory,t>32);return(0,y.jsx)(yt,{$size:t,children:i?(0,y.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,y.jsx)(r,{size:t}):(0,y.jsx)(d,{size:t})})}function st(e){let[t,n]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function ct({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:a}){let o=(0,v.useRef)(null),ee=st(o),[s,c]=(0,v.useState)(!1),te=!e.isDirectory&&e.hasContent&&ee?e.contentPath||e.originalPath:null,l=Ne(te,192,e.deleted),u=l!==null&&!s;return(0,y.jsxs)(le,{$busy:!1,$current:!1,$dim:!1,$image:u,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:a,onDoubleClick:i,ref:o,title:e.originalPath||e.name,children:[(0,y.jsx)(De,{children:u?(0,y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>c(!0),src:l}):(0,y.jsx)(me,{children:(0,y.jsx)(ot,{entry:e,near:ee,size:ve(t)})})}),(0,y.jsx)(w,{children:(0,y.jsx)(_e,{children:e.name})})]})}var lt=u.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ut=u(_)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,dt=u(_)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,ft=u.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,pt=u.div`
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
`,S=u.button`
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
`,mt=u.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,ht=u.div`
    position: relative;
`,gt=u.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,_t=u.div`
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
`,C=u.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vt=u(C)`
    display: flex;
    align-items: center;
    gap: 9px;
`,w=u(h)`
    user-select: none;
`,yt=u.span`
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
`,bt=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,xt=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,St=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ct=u(C)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,wt=u.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Tt=u.button`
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
`,Et=u.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Dt=u.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Ot=u.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{b as RecycleView};