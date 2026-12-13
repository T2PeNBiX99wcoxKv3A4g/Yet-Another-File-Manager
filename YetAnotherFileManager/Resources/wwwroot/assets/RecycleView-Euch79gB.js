import{A as e,C as t,E as n,P as r,S as i,j as a}from"./dist-CYaT4qoF.js";import{h as o,k as s,p as c,w as l}from"./theme-DZeTjFF1.js";import{A as ee,L as te,N as u,O as ne,T as re,a as ie,d as ae,ot as oe,t as se,u as ce,ut as d,x as le}from"./ConfirmDialog-DPGhk1eR.js";import{$ as f,At as ue,O as de,Pt as fe,Tt as pe,_t as me,at as he,ct as ge,dt as _e,et as ve,ft as ye,gt as be,ht as xe,it as Se,jt as p,k as Ce,kt as we,lt as Te,mt as Ee,n as m,nt as De,ot as h,pt as Oe,r as ke,rt as Ae,st as je,tt as Me,ut as Ne,vt as Pe,wt as Fe,xt as Ie}from"./main-Cwohy3vv.js";import{t as Le}from"./textSearch-DK3Z84Kg.js";import{A as Re,C as g,Mt as _,Nt as ze,U as Be,V as Ve,W as He,at as Ue,ot as We,q as Ge,z as Ke}from"./panel-B7GEJYAG.js";var qe=s(),v=r(a()),y=t(),Je=e=>(0,y.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,y.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,y.jsx)(`path`,{d:`M4 4v6h6`})]}),Ye=[{id:`folders`,label:`folders`,match:e=>e.isDirectory},{id:`image`,label:`images`,match:e=>p(e.name)===`image`},{id:`video`,label:`videos`,match:e=>p(e.name)===`video`},{id:`files`,label:`other_files`,match:()=>!0}],Xe=we.map(({kind:e,label:t})=>({id:e,label:t,match:t=>!t.isDirectory&&p(t.name)===e}));function Ze(e,t){let n=t.map(e=>({id:e.id,label:e.label,entries:[]}));for(let r of e){let e=t.findIndex(e=>e.match(r));e>=0&&n[e].entries.push(r)}return n.filter(e=>e.entries.length>0)}var Qe=38,$e=190,et=120;function b({onOpenLocation:e,find:t,columns:r,mode:a,gridSize:s,iconSize:oe,showPreview:d,imageStripHeight:ye,onImageStripHeight:be,onSearchMatches:xe,selectMatchesToken:p,onShowDetails:we,onPreviewChange:Ee,platform:Oe,toolbarSlot:Pe,onStatusChange:Be}){let b=i(),rt=Ce(`recycle`),w=Oe===`windows`,[T,Tt]=(0,v.useState)([]),[Et,Dt]=(0,v.useState)([]),[Ot,kt]=(0,v.useState)(!1),[At,E]=(0,v.useState)(null),[jt,Mt]=(0,v.useState)(!0),[D,O]=(0,v.useState)(!1),[Nt,Pt]=(0,v.useState)(null),[k,Ft]=(0,v.useState)(!1),[A,j]=(0,v.useState)(()=>new Set),[It,Lt]=(0,v.useState)(null),[M,Rt]=(0,v.useState)(()=>{let e=Fe(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[zt,N]=(0,v.useState)(null),[P,F]=(0,v.useState)(null),[Bt,Vt]=(0,v.useState)(0),[Ht,Ut]=(0,v.useState)(600),[Wt,Gt]=(0,v.useState)(ye),I=(0,v.useRef)(null),Kt=(0,v.useRef)(null),qt=(0,v.useRef)(null),Jt=(0,v.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...r.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...r.includes(`deleted`)?[`150px`]:[],...r.includes(`size`)?[`90px`]:[],...r.includes(`type`)?[`80px`]:[],`58px`].join(` `),[r]),Yt=e=>{I.current={y:e.clientY,height:Wt},e.currentTarget.setPointerCapture(e.pointerId)},Xt=e=>{let t=I.current;if(!t)return;let n=Math.max(et,Math.round(window.innerHeight*.7));Gt(Math.min(n,Math.max(et,t.height+t.y-e.clientY)))},Zt=e=>{I.current&&(I.current=null,e.currentTarget.releasePointerCapture(e.pointerId),be(Wt))},Qt=()=>{Gt($e),be($e)},L=(0,v.useCallback)(async()=>{Mt(!0),Pt(null);try{Tt(await re(k))}catch(e){Pt(e instanceof Error?e.message:String(e))}finally{Mt(!1)}},[k]),R=(0,v.useCallback)(async()=>{try{Tt(await re(k))}catch{}},[k]);(0,v.useEffect)(()=>{L()},[L]),(0,v.useEffect)(()=>{if(!n.available)return;let e=n.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,v.useEffect)(()=>{if(!n.available)return;let e=!0,t;return ee().then(n=>{e&&!n&&(t=window.setInterval(()=>void R(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,v.useEffect)(()=>{let e=qt.current;if(!e)return;let t=()=>Ut(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,v.useEffect)(()=>{k||(Dt([]),kt(!1),E(null))},[k]),(0,v.useEffect)(()=>{j(e=>{let t=new Set(T.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[T]);let z=(0,v.useMemo)(()=>{let e=new Set(T.map(e=>e.id));return[...T,...Et.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=tt(e,t,M.column);return M.descending?-n:n})},[T,Et,M]),B=(0,v.useMemo)(()=>!t?.open||t.query.trim().length===0?z:z.filter(e=>fe(e.name,t)||fe(e.originalPath,t)),[z,t?.open,t?.query,t?.matchCase,t?.regex]),$t=t?.open&&t.query.trim().length>0?B.length===0:z.length===0,V=(0,v.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),en=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,v.useMemo)(()=>d?z.filter(e=>!e.isDirectory&&e.hasContent&&ue(e.name)):[],[z,d]),tn=(0,v.useMemo)(()=>Ze(z,Ye),[z]),nn=(0,v.useMemo)(()=>Ze(H,Xe),[H]),rn=(0,v.useMemo)(()=>H.map(e=>e.id),[H]),U=en(rn),an=(0,v.useRef)(null);Le(an,t??null,`[data-search-block]`,xe??(()=>void 0),[z]),(0,v.useEffect)(()=>{j(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,v.useEffect)(()=>{p&&j(new Set(B.map(e=>e.id)))},[p]);let W=(0,v.useMemo)(()=>z.filter(e=>A.has(e.id)),[z,A]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),on=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&It){let t=z.findIndex(e=>e.id===It),i=z.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(z[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),Lt(e.id)},q=(0,v.useCallback)(()=>j(new Set(B.map(e=>e.id))),[B]),J=B.length>0&&B.every(e=>A.has(e.id)),Y=(0,v.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){O(!0);try{let t=await u(e);!t.ok&&!t.cancelled&&await ie(l(b,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[L,G,b]),sn=(0,v.useCallback)(async()=>{let e=K.map(e=>e.id);if(F(null),e.length!==0){O(!0);try{let t=await ce(e);!t.ok&&!t.cancelled&&await ie(l(b,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),await L()}finally{O(!1)}}},[K,L,b]),cn=async()=>{F(null),O(!0);try{let e=await ae(k);!e.ok&&e.failed&&await ie(l(b,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),j(new Set),await L()}finally{O(!1)}},ln=async()=>{O(!0),E(null);try{let e=await le();if(e.cancelled){E(`Elevation was declined — nothing was read.`);return}if(e.failed){E(`The elevated helper could not produce a report. Try again.`);return}Dt(e.entries),kt(!0)}finally{O(!1)}},un=async()=>{O(!0),F(null);try{await ne(),Dt([]),kt(!1),E(null),await L()}finally{O(!1)}},dn=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},fn=e=>{navigator.clipboard.writeText(e.originalPath)},pn=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),N({x:e.clientX,y:e.clientY})};(0,v.useEffect)(()=>(de(`recycle`,A.size>0?(e,t)=>N({x:e,y:t}):null),()=>de(`recycle`,null)),[A]),(0,v.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&F(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(j(new Set),N(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let mn=[{label:b(`restore`),icon:(0,y.jsx)(Je,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:b(`delete_permanently`),icon:(0,y.jsx)(_,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>F(`delete`)},{label:b(`properties`),icon:(0,y.jsx)(Ge,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&te(e.id)}},{label:b(`open_original_location`),icon:(0,y.jsx)(He,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&dn(e)}},{label:b(`copy_original_path`),icon:(0,y.jsx)(Re,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&fn(e)}},{label:b(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:b(`type`),value:b(S(X))},{label:b(`original_location`),value:X.originalPath||`—`},{label:b(`date_deleted`),value:o(X.deleted),time:X.deleted},{label:b(`size`),value:X.isDirectory?`—`:c(X.size)},...X.owner?[{label:b(`owner`),value:X.owner}]:[],{label:b(`status`),value:X.isOrphan?b(X.hasContent?`record_missing`:`metadata_only`):X.removable?b(`restorable`):b(`other_profile`)}]}:null,hn=W.length>1?l(b,W.length,`k_1_item_selected`,`count_items_selected`):void 0,gn=(0,v.useRef)(``);(0,v.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${hn??``}`;gn.current!==e&&(gn.current=e,Ee?.(Z,hn))},[Z,hn,Ee]);let _n=jt?b(`reading`):l(b,z.length,`k_1_item`,`count_items`)+(A.size>0?` · ${b(`count_selected`,{count:A.size})}`:``);(0,v.useEffect)(()=>{Be?.(_n)},[_n,Be]);let Q=Math.max(Qe,oe+20),vn=!(t?.open&&t.query.trim().length>0)&&z.length>80,yn=Math.max(1,Math.ceil(Math.max(Ht,Q*8)/Q)),bn=vn?Math.min(Math.max(0,Math.floor(Bt/Q)-4),Math.max(0,z.length-yn)):0,xn=vn?z.slice(bn,Math.min(z.length,bn+yn+8)):z,Sn=e=>(0,y.jsxs)(pt,{$checked:A.has(e.id),$columns:Jt,$height:Q,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>on(e,t),onContextMenu:t=>pn(t,e),onDoubleClick:()=>{j(new Set([e.id])),Lt(e.id),we?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,y.jsx)(je,{$checked:A.has(e.id),onClick:t=>{t.stopPropagation(),V([e.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(e.id)?b(`deselect`):b(`select`),type:`button`,children:A.has(e.id)&&(0,y.jsx)(g,{size:10})}),(0,y.jsxs)(mt,{children:[(0,y.jsx)(nt,{entry:e,size:oe}),(0,y.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,y.jsx)(xt,{children:b(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,y.jsx)(xt,{$other:!0,children:b(`other_profile`)})]}),r.includes(`original`)&&(0,y.jsx)(ht,{children:e.originalPath||`—`}),r.includes(`deleted`)&&(0,y.jsx)(gt,{children:o(e.deleted)}),r.includes(`size`)&&(0,y.jsx)(_t,{children:e.isDirectory?`—`:c(e.size)}),r.includes(`type`)&&(0,y.jsx)(vt,{children:b(S(e))}),(0,y.jsxs)(yt,{children:[e.removable&&!e.isOrphan&&(0,y.jsx)(bt,{onClick:t=>{t.stopPropagation(),u([e.id]).then(L)},title:b(`restore_to_its_original_folder`),type:`button`,children:(0,y.jsx)(Je,{})}),e.removable&&(0,y.jsx)(bt,{$danger:!0,onClick:t=>{t.stopPropagation(),j(new Set([e.id])),F(`delete`)},title:e.isOrphan&&!e.hasContent?b(`remove_the_leftover_record`):b(`delete_permanently`),type:`button`,children:(0,y.jsx)(_,{size:13})})]})]},e.id),Cn=e=>(0,y.jsx)(it,{entry:e,gridSize:s,onMenu:t=>pn(t,e),onSelect:t=>on(e,t),onShow:()=>{j(new Set([e.id])),Lt(e.id),we?.()},selected:A.has(e.id)},e.id);return(0,y.jsxs)(at,{ref:Kt,onContextMenu:e=>pn(e),children:[Pe&&(0,qe.createPortal)((0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(ke,{}),(0,y.jsx)(ot,{$on:k,onClick:()=>Ft(e=>!e),title:b(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,y.jsx)(Ve,{size:16})}),k&&w&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(m,{disabled:D||Ot,onClick:()=>void ln(),title:b(Ot?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,y.jsx)(Ue,{size:16})}),Ot&&Et.length>0&&(0,y.jsx)(st,{disabled:D,onClick:()=>F(`purge`),title:b(`delete_every_orphan`),type:`button`,children:(0,y.jsx)(Ke,{size:16})})]}),(0,y.jsx)(m,{disabled:D||G.length===0,onClick:()=>void Y(),title:b(`restore`),type:`button`,children:(0,y.jsx)(Je,{height:16,width:16})}),(0,y.jsx)(st,{disabled:D||K.length===0,onClick:()=>F(`delete`),title:b(`delete`),type:`button`,children:(0,y.jsx)(_,{size:16})}),(0,y.jsx)(st,{disabled:D||z.length===0,onClick:()=>F(`empty`),title:b(`empty`),type:`button`,children:(0,y.jsx)(ze,{size:16})}),rt.available&&(0,y.jsx)(m,{onClick:e=>rt.open(e.clientX,e.clientY),title:b(`selection_menu`),type:`button`,children:(0,y.jsx)(We,{size:16})})]}),Pe),At&&(0,y.jsx)(Ct,{children:At}),Nt&&(0,y.jsx)(wt,{children:Nt}),!Nt&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(St,{ref:an,children:a===`grid`?(0,y.jsxs)(ve,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[z.length>0&&(0,y.jsxs)(he,{children:[(0,y.jsx)(h,{$checked:J,$partial:!J&&A.size>0,"aria-label":b(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?j(new Set):q()},title:b(J?`select_none`:`select_all`),type:`button`,children:J?(0,y.jsx)(g,{size:10}):A.size>0?(0,y.jsx)(f,{}):null}),(0,y.jsx)(`span`,{children:b(J?`select_none`:`select_all`)})]}),!jt&&$t&&(0,y.jsx)(wt,{children:t?.open&&t.query.trim().length>0?b(`no_matching_items`):b(`the_recycle_bin_is_empty`)}),tn.map(e=>{let t=e.entries.map(e=>e.id),n=en(t);return(0,y.jsxs)(Se,{children:[(0,y.jsxs)(De,{children:[(0,y.jsx)(h,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?b(`select_none`):b(`select_all`),onClick:()=>V(t),title:n.checked?b(`select_none`):b(`select_all`),type:`button`,children:n.checked?(0,y.jsx)(g,{size:10}):n.partial?(0,y.jsx)(f,{}):null}),b(e.label),(0,y.jsx)(Me,{children:e.entries.length}),(0,y.jsx)(Ae,{})]}),(0,y.jsx)(me,{$size:s,children:e.entries.map(Cn)})]},e.id)})]}):(0,y.jsxs)(ct,{children:[(0,y.jsxs)(lt,{$columns:Jt,children:[(0,y.jsx)(h,{$checked:J,$partial:!J&&A.size>0,onClick:()=>J?j(new Set):q(),title:b(J?`select_none`:`select_all`),type:`button`,children:J?(0,y.jsx)(g,{size:10}):A.size>0&&(0,y.jsx)(f,{})}),(0,y.jsxs)(C,{onClick:()=>$(`name`),type:`button`,children:[b(`name`),x(M,`name`)]}),r.includes(`original`)&&(0,y.jsxs)(C,{onClick:()=>$(`original`),type:`button`,children:[b(`original_location`),x(M,`original`)]}),r.includes(`deleted`)&&(0,y.jsxs)(C,{onClick:()=>$(`deleted`),type:`button`,children:[b(`date_deleted`),x(M,`deleted`)]}),r.includes(`size`)&&(0,y.jsxs)(C,{onClick:()=>$(`size`),type:`button`,children:[b(`size`),x(M,`size`)]}),r.includes(`type`)&&(0,y.jsxs)(C,{onClick:()=>$(`type`),type:`button`,children:[b(`type`),x(M,`type`)]}),(0,y.jsx)(`span`,{})]}),(0,y.jsxs)(ut,{onScroll:e=>Vt(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:qt,children:[!jt&&$t&&(0,y.jsx)(wt,{children:t?.open&&t.query.trim().length>0?b(`no_matching_items`):b(`the_recycle_bin_is_empty`)}),vn?(0,y.jsx)(dt,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:z.length*Q},children:(0,y.jsx)(ft,{style:{transform:`translateY(${bn*Q}px)`},children:xn.map(Sn)})}):xn.map(Sn)]})]})}),d&&a===`list`&&H.length>0&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(ge,{onDoubleClick:Qt,onPointerDown:Yt,onPointerMove:Xt,onPointerUp:Zt,title:b(`drag_to_resize_double_click_to_reset`)}),(0,y.jsxs)(Te,{style:{height:Wt},children:[(0,y.jsxs)(_e,{children:[rn.length>0&&(0,y.jsx)(h,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?b(`select_none`):b(`select_all`),onClick:e=>{e.stopPropagation(),V(rn)},title:U.checked?b(`select_none`):b(`select_all`),type:`button`,children:U.checked?(0,y.jsx)(g,{size:10}):U.partial?(0,y.jsx)(f,{}):null}),b(`preview`),(0,y.jsx)(Ne,{children:H.length})]}),(0,y.jsx)(ve,{children:nn.map(e=>{let t=e.entries.map(e=>e.id),n=en(t);return(0,y.jsxs)(Se,{children:[(0,y.jsxs)(De,{children:[(0,y.jsx)(h,{$checked:n.checked,$partial:n.partial,"aria-label":n.checked?b(`select_none`):b(`select_all`),onClick:()=>V(t),title:n.checked?b(`select_none`):b(`select_all`),type:`button`,children:n.checked?(0,y.jsx)(g,{size:10}):n.partial?(0,y.jsx)(f,{}):null}),b(e.label),(0,y.jsx)(Me,{children:e.entries.length}),(0,y.jsx)(Ae,{})]}),(0,y.jsx)(me,{$size:s,children:e.entries.map(Cn)})]},e.id)})})]})]})]}),zt&&(0,y.jsx)(Ie,{items:mn,onClose:()=>N(null),x:zt.x,y:zt.y}),(0,y.jsx)(se,{confirmLabel:b(P===`empty`?`empty_the_bin`:P===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:P===`empty`?l(b,z.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):P===`purge`?b(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):l(b,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>F(null),onConfirm:()=>{P===`empty`?cn():P===`purge`?un():sn()},open:P!==null,title:b(P===`empty`?`empty_the_recycle_bin`:P===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){Rt(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return pe(`yafm.recycle.sort`,n),n})}}function tt(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return S(e).localeCompare(S(t),void 0,{sensitivity:`base`})}}function x(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function S(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function nt({entry:e,size:t=18}){let n=oe(e.originalPath,e.isDirectory,t>32);return(0,y.jsx)(T,{$size:t,children:n?(0,y.jsx)(`img`,{alt:``,height:t,src:n,width:t}):e.isDirectory?(0,y.jsx)(He,{size:t}):(0,y.jsx)(Be,{size:t})})}function rt(e){let[t,n]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function it({entry:e,gridSize:t,selected:n,onSelect:r,onShow:i,onMenu:a}){let o=(0,v.useRef)(null),s=rt(o),[c,l]=(0,v.useState)(!1),ee=!e.isDirectory&&e.hasContent&&s?e.contentPath||e.originalPath:null,te=d(ee,192,e.deleted),u=te!==null&&!c;return(0,y.jsxs)(ye,{$busy:!1,$current:!1,$dim:!1,$image:u,$selected:n,"data-search-block":`true`,onClick:r,onContextMenu:a,onDoubleClick:i,ref:o,title:e.originalPath||e.name,children:[(0,y.jsx)(xe,{children:u?(0,y.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>l(!0),src:te}):(0,y.jsx)(Ee,{children:(0,y.jsx)(nt,{entry:e,size:Pe(t)})})}),(0,y.jsx)(Oe,{children:(0,y.jsx)(be,{children:e.name})})]})}var at=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,ot=e(m)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,st=e(m)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,ct=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,lt=e.div`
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
`,C=e.button`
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
`,ut=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,dt=e.div`
    position: relative;
`,ft=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,pt=e.div`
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
`,w=e.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,mt=e(w)`
    display: flex;
    align-items: center;
    gap: 9px;
`,T=e.span`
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
`,ht=e(w)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,gt=e(w)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,_t=e(w)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,vt=e(w)`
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
`;export{b as RecycleView};