import{D as e,G as t,It as n,J as r,Lt as i,P as ee,U as te,Z as ne,gn as a,ln as re,lt as ie,pn as ae,q as o,un as s,ut as oe,vn as se,xn as ce}from"./panel-C2XFgkgh.js";import{H as le,N as c,S as ue,b as de,v as fe}from"./scrollbars-TS7cogIQ.js";import{E as pe,F as me,O as he,S as ge,a as _e,dt as ve,j as ye,o as be,st as xe,v as Se}from"./files-gkefBkDq.js";import{A as Ce,i as l}from"./dialogs-DmUivzav.js";import{a as we,c as Te,i as Ee,l as De,n as Oe,r as ke,s as Ae,t as je}from"./grouping-UXHAbDmk.js";import{C as Me,S as Ne,_ as Pe,a as Fe,c as u,d as Ie,f as Le,g as Re,h as ze,i as Be,l as Ve,m as He,n as Ue,o as We,p as Ge,r as Ke,s as qe,t as d,u as Je,w as Ye,x as Xe,y as Ze}from"./EntryTiles-BFZsRl3Z.js";import{a as Qe,r as $e,t as et}from"./atoms-bhPFQihN.js";import{t as tt}from"./notifications-C3px5vD9.js";import{a as nt,l as rt,r as it}from"./storage-DLJNkAnr.js";import{t as at}from"./textSearch-BjuuGntT.js";import{n as f,r as ot}from"./main-wj91W3yF.js";import{t as st}from"./ConfirmDialog-BFLDRERc.js";var ct=le();se();var p=ce(se(),1),m=s(),lt=e=>(0,m.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,m.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,m.jsx)(`path`,{d:`M4 4v6h6`})]}),ut=38,dt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),h=new Intl.Collator(void 0,{sensitivity:`base`});function ft({onOpenLocation:a,find:o,columns:s,mode:se,gridSize:ce,iconSize:le,showPreview:ve,imageStripHeight:xe,onImageStripHeight:Ne,onSearchMatches:Pe,selectMatchesToken:Re,onShowDetails:ze,onPreviewChange:He,platform:Ze,toolbarSlot:$e,onStatusChange:dt}){let h=re(),ft=we(`recycle`),_=Ze===`windows`,[y,kt]=(0,p.useState)([]),[b,x]=(0,p.useState)([]),[Kt,S]=(0,p.useState)(!1),[qt,C]=(0,p.useState)(null),[Jt,Yt]=(0,p.useState)(!0),[w,T]=(0,p.useState)(!1),[Xt,Zt]=(0,p.useState)(null),[E,Qt]=(0,p.useState)(!1),[$t,D]=(0,p.useState)(()=>new Set),[O,k]=(0,p.useState)(null),[A,j]=(0,p.useState)(null),M=(0,p.useRef)(null),[N,P]=(0,p.useState)(()=>new Set),[en,tn]=(0,p.useState)(null),[F,nn]=(0,p.useState)(()=>{let e=it(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[rn,an]=(0,p.useState)(null),[I,L]=(0,p.useState)(null),[on,sn]=(0,p.useState)(0),[cn,ln]=(0,p.useState)(600),R=Me(xe,Ne),un=(0,p.useRef)(null),dn=(0,p.useRef)(null),fn=(0,p.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...s.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...s.includes(`deleted`)?[`150px`]:[],...s.includes(`size`)?[`90px`]:[],...s.includes(`type`)?[`80px`]:[],`58px`].join(` `),[s]),z=(0,p.useCallback)(async()=>{Yt(!0),Zt(null);try{kt(await ge(E))}catch(e){Zt(fe(e))}finally{Yt(!1)}},[E]),B=(0,p.useCallback)(async()=>{try{kt(await ge(E))}catch{}},[E]);(0,p.useEffect)(()=>{z()},[z]),(0,p.useEffect)(()=>{if(!ae.available)return;let e=ae.on(e=>{e.type===`recycle.changed`&&B()}),t=()=>void B();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[B]),(0,p.useEffect)(()=>tt(`fs.recycle.progress`,e=>{(M.current===`empty`||M.current===`delete`)&&k({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,p.useEffect)(()=>{if(!ae.available)return;let e=!0,t;return he().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||B()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[B]),(0,p.useEffect)(()=>{let e=dn.current;if(!e)return;let t=()=>ln(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,p.useEffect)(()=>{E||(x([]),S(!1),C(null))},[E]),(0,p.useEffect)(()=>{P(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let V=(0,p.useMemo)(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...b.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,pt(e,F.column));return t.sort((e,t)=>{let r=mt(n.get(e),n.get(t),F.column);return F.descending?-r:r})},[y,b,F]),H=(0,p.useMemo)(()=>!o?.open||o.query.trim().length===0?V:V.filter(e=>rt(e.name,o)||rt(e.originalPath,o)),[V,o?.open,o?.query,o?.matchCase,o?.regex]),pn=o?.open&&o.query.trim().length>0?H.length===0:V.length===0,mn=(0,p.useCallback)(e=>{P(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),hn=e=>{let t=e.reduce((e,t)=>e+ +!!N.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},gn=(0,p.useMemo)(()=>V.some(e=>!e.isDirectory&&e.hasContent&&De(e.name)),[V]),U=Ye(ve&&se===`list`&&gn),W=(0,p.useMemo)(()=>ve||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&De(e.name)):[],[V,ve,U.mounted]),_n=(0,p.useMemo)(()=>ke(V,je,e=>e),[V]),vn=(0,p.useMemo)(()=>ke(W,Oe,e=>e),[W]),yn=(0,p.useMemo)(()=>W.map(e=>e.id),[W]),G=hn(yn),bn=(0,p.useRef)(null);at(bn,o??null,`[data-search-block]`,Pe??(()=>void 0),[V]),(0,p.useEffect)(()=>{P(new Set)},[o?.open,o?.query,o?.matchCase,o?.regex]),(0,p.useEffect)(()=>{Re&&P(new Set(H.map(e=>e.id)))},[Re]);let K=(0,p.useMemo)(()=>V.filter(e=>N.has(e.id)),[V,N]),xn=E&&_&&Kt&&b.some(e=>e.isOrphan&&!e.removable),Sn=(0,p.useMemo)(()=>V.filter(e=>e.removable||xn&&e.isOrphan),[xn,V]),q=K.filter(e=>e.removable&&!e.isOrphan),J=K.filter(e=>e.removable),Cn=(e,t)=>{let n=t.ctrlKey||t.metaKey;P(r=>{if(t.shiftKey&&en){let t=V.findIndex(e=>e.id===en),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),te=Math.max(t,i);for(let t=ee;t<=te;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),tn(e.id)},Y=(0,p.useCallback)(()=>P(new Set(H.map(e=>e.id))),[H]),X=H.length>0&&H.every(e=>N.has(e.id)),wn=(0,p.useCallback)(async()=>{let e=q.map(e=>e.id);if(e.length!==0){T(!0);try{let t=await ye(e);!t.ok&&!t.cancelled&&await l(c(h,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await z()}finally{T(!1)}}},[z,q,h]),Tn=(0,p.useCallback)(async()=>{let e=J.map(e=>e.id);if(L(null),e.length!==0){M.current=`delete`,j(`delete`),D(new Set(e)),k({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),T(!0);try{let t=await _e(e);!t.ok&&!t.cancelled&&await l(c(h,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await z()}catch(e){await l(fe(e))}finally{M.current=null,D(new Set),k(null),j(null),T(!1)}}},[J,z,h]),En=async()=>{L(null);let e=xn,t=Sn.map(e=>e.id);M.current=`empty`,j(`empty`),D(new Set(t)),k({done:0,total:t.length,id:null,name:null,filesDone:0,filesTotal:0}),T(!0);try{let t=await be(E,e),n=t.remaining??[];if(!t.ok&&t.failed&&await l(c(h,t.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:t.failed})),n.length>0){if(e){let e=n.filter(e=>!e.removable);x(e),S(e.length>0)}C(`${h(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`)}else e&&t.ok&&(x([]),S(!1),C(null));P(new Set),await z()}catch(e){await l(fe(e))}finally{M.current=null,D(new Set),k(null),j(null),T(!1)}},Dn=async()=>{if(_){T(!0),C(null);try{let e=await Se();if(e.cancelled){C(`Elevation was declined — nothing was read.`);return}if(e.failed){C(`The elevated helper could not produce a report. Try again.`);return}x(e.entries),S(!0)}finally{T(!1)}}},On=async()=>{if(!_)return;let e=V.filter(e=>e.isOrphan).map(e=>e.id);M.current=`purge`,j(`purge`),D(new Set(e)),k(null),T(!0),L(null);try{let e=await pe();e.cancelled?C(`Elevation was declined — nothing was removed.`):e.failed?C(`The elevated helper could not produce a report. Try again.`):e.ok?(x([]),S(!1),C(null)):(x(e.remaining),S(e.remaining.length>0),C(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`))),await z()}catch(e){C(fe(e))}finally{M.current=null,D(new Set),k(null),j(null),T(!1)}},kn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));a(t>0?e.originalPath.slice(0,t):e.originalPath)},An=e=>{Te(e.originalPath)},jn=(e,t)=>{e.preventDefault(),t&&!N.has(t.id)&&P(new Set([t.id])),an({x:e.clientX,y:e.clientY})};(0,p.useEffect)(()=>(Ee(`recycle`,N.size>0?(e,t)=>an({x:e,y:t}):null),()=>Ee(`recycle`,null)),[N]),(0,p.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Y()):e.key===`delete`?(e.preventDefault(),J.length>0&&L(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),wn()):e.key===`Escape`&&(P(new Set),an(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,wn,Y]);let Mn=[{label:h(`restore`),icon:(0,m.jsx)(lt,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void wn()},{label:h(`delete_permanently`),icon:(0,m.jsx)(n,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>L(`delete`)},{label:h(`properties`),icon:(0,m.jsx)(ne,{size:14}),disabled:K.length!==1||!_&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(_?me(e.id):Ce([e.contentPath]))}},{label:h(`open_original_location`),icon:(0,m.jsx)(r,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&kn(e)}},{label:h(`copy_original_path`),icon:(0,m.jsx)(ee,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&An(e)}},{label:h(`select_all`),separatorBefore:!0,onSelect:Y}],Z=K.length>0?K[0]:null,Nn=Z?{name:Z.name,path:Z.contentPath||Z.originalPath,isDirectory:Z.isDirectory,size:Z.size,modified:Z.deleted,fields:[{label:h(`type`),value:h(ht(Z))},{label:h(`original_location`),value:Z.originalPath||`—`},{label:h(`date_deleted`),value:ue(Z.deleted),time:Z.deleted},{label:h(`size`),value:Z.isDirectory?`—`:de(Z.size)},...Z.owner?[{label:h(`owner`),value:Z.owner}]:[],{label:h(`status`),value:Z.isOrphan?h(Z.hasContent?`record_missing`:`metadata_only`):Z.removable?h(`restorable`):h(`other_profile`)}]}:null,Pn=K.length>1?c(h,K.length,`k_1_item_selected`,`count_items_selected`):void 0,Fn=(0,p.useRef)(``);(0,p.useEffect)(()=>{let e=`${Nn?.path??``}|${Nn?.modified??0}|${Pn??``}`;Fn.current!==e&&(Fn.current=e,He?.(Nn,Pn))},[Nn,Pn,He]);let In=Jt?h(`reading`):c(h,V.length,`k_1_item`,`count_items`)+(N.size>0?` · ${h(`count_selected`,{count:N.size})}`:``);(0,p.useEffect)(()=>{dt?.(In)},[In,dt]);let Q=Math.max(ut,le+20),Ln=!(o?.open&&o.query.trim().length>0)&&V.length>80,Rn=Math.max(1,Math.ceil(Math.max(cn,Q*8)/Q)),zn=Ln?Math.min(Math.max(0,Math.floor(on/Q)-4),Math.max(0,V.length-Rn)):0,Bn=Ln?V.slice(zn,Math.min(V.length,zn+Rn+8)):V,Vn=O?.id??null,Hn=t=>{let r=$t.has(t.id),i=r&&Vn===t.id;return(0,m.jsxs)(Dt,{$active:i,$busy:r,$checked:N.has(t.id),$columns:fn,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>Cn(t,e),onContextMenu:e=>jn(e,t),onDoubleClick:()=>{P(new Set([t.id])),tn(t.id),ze?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,m.jsx)(Ve,{$checked:N.has(t.id),onClick:e=>{e.stopPropagation(),mn([t.id])},onDoubleClick:e=>e.stopPropagation(),title:N.has(t.id)?h(`deselect`):h(`select`),type:`button`,children:N.has(t.id)&&(0,m.jsx)(e,{size:10})}),(0,m.jsxs)(Ot,{children:[(0,m.jsx)(gt,{entry:t,size:le}),(0,m.jsx)(`span`,{children:t.name}),r&&(0,m.jsx)(_t,{active:i}),t.isOrphan&&(0,m.jsx)(et,{tone:`amber`,children:h(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,m.jsx)(et,{children:h(`other_profile`)})]}),s.includes(`original`)&&(0,m.jsx)(At,{children:t.originalPath||`—`}),s.includes(`deleted`)&&(0,m.jsx)(jt,{children:ue(t.deleted)}),s.includes(`size`)&&(0,m.jsx)(Mt,{children:t.isDirectory?`—`:de(t.size)}),s.includes(`type`)&&(0,m.jsx)(Nt,{children:h(ht(t))}),(0,m.jsxs)(Pt,{children:[t.removable&&!t.isOrphan&&(0,m.jsx)(Ft,{onClick:e=>{e.stopPropagation(),ye([t.id]).then(z)},title:h(`restore_to_its_original_folder`),type:`button`,children:(0,m.jsx)(lt,{})}),t.removable&&(0,m.jsx)(Ft,{$danger:!0,onClick:e=>{e.stopPropagation(),P(new Set([t.id])),L(`delete`)},title:t.isOrphan&&!t.hasContent?h(`remove_the_leftover_record`):h(`delete_permanently`),type:`button`,children:(0,m.jsx)(n,{size:13})})]})]},t.id)},Un=e=>{let t=$t.has(e.id);return(0,m.jsx)(vt,{active:t&&Vn===e.id,deleting:t,entry:e,gridSize:ce,onMenu:t=>jn(t,e),onSelect:t=>Cn(e,t),onShow:()=>{P(new Set([e.id])),tn(e.id),ze?.()},selected:N.has(e.id)},e.id)},Wn=!!(O&&O.filesTotal&&O.filesTotal>0),Gn=Wn?Math.min(100,(O?.filesDone??0)/(O?.filesTotal??1)*100):O&&O.total>0?Math.min(100,O.done/O.total*100):0,Kn=A===`purge`||!O||!Wn&&O.total===0;return(0,m.jsxs)(yt,{ref:un,onContextMenu:e=>jn(e),children:[$e&&(0,ct.createPortal)((0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(ot,{}),(0,m.jsx)(bt,{$on:E,onClick:()=>Qt(e=>!e),title:h(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,m.jsx)(t,{size:16})}),E&&_&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(f,{disabled:w||Kt,onClick:()=>void Dn(),title:h(Kt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,m.jsx)(ie,{size:16})}),Kt&&b.length>0&&(0,m.jsx)(xt,{disabled:w,onClick:()=>L(`purge`),title:h(`delete_every_orphan`),type:`button`,children:(0,m.jsx)(te,{size:16})})]}),(0,m.jsx)(f,{disabled:w||q.length===0,onClick:()=>void wn(),title:h(`restore`),type:`button`,children:(0,m.jsx)(lt,{height:16,width:16})}),(0,m.jsx)(xt,{disabled:w||J.length===0,onClick:()=>L(`delete`),title:h(`delete`),type:`button`,children:(0,m.jsx)(n,{size:16})}),(0,m.jsx)(xt,{disabled:w||Sn.length===0,onClick:()=>L(`empty`),title:h(`empty`),type:`button`,children:(0,m.jsx)(i,{size:16})}),ft.available&&(0,m.jsx)(f,{onClick:e=>ft.open(e.clientX,e.clientY),title:h(`selection_menu`),type:`button`,children:(0,m.jsx)(oe,{size:16})})]}),$e),A&&(0,m.jsxs)(Rt,{children:[(0,m.jsx)(Qe,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,m.jsxs)(zt,{children:[(0,m.jsxs)(Bt,{children:[(0,m.jsx)(`span`,{children:h(A===`purge`?`purging_orphaned_recycle_bin_records`:A===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),O&&(0,m.jsxs)(Vt,{children:[`${O.done} / ${O.total}`,Wn?` · ${O.filesDone??0} / ${O.filesTotal??0}`:``]}),O?.name&&(0,m.jsx)(Ht,{children:O.name})]}),(0,m.jsx)(Ut,{children:(0,m.jsx)(Wt,{$indeterminate:Kn,$percent:Gn})})]})]}),qt&&(0,m.jsx)(Lt,{children:qt}),Xt&&(0,m.jsx)(Gt,{children:Xt}),!Xt&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(It,{ref:bn,children:se===`grid`?(0,m.jsxs)(Ue,{onClick:e=>{e.target===e.currentTarget&&P(new Set)},children:[V.length>0&&(0,m.jsxs)(qe,{children:[(0,m.jsx)(u,{$checked:X,$partial:!X&&N.size>0,"aria-label":h(X?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),X?P(new Set):Y()},title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,m.jsx)(e,{size:10}):N.size>0?(0,m.jsx)(d,{}):null}),(0,m.jsx)(`span`,{children:h(X?`select_none`:`select_all`)})]}),!Jt&&pn&&(0,m.jsx)(Gt,{children:o?.open&&o.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),_n.map(t=>{let n=t.items.map(e=>e.id),r=hn(n);return(0,m.jsxs)(We,{children:[(0,m.jsxs)(Be,{children:[(0,m.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?h(`select_none`):h(`select_all`),onClick:()=>mn(n),title:r.checked?h(`select_none`):h(`select_all`),type:`button`,children:r.checked?(0,m.jsx)(e,{size:10}):r.partial?(0,m.jsx)(d,{}):null}),h(t.label),(0,m.jsx)(Ke,{children:t.items.length}),(0,m.jsx)(Fe,{})]}),(0,m.jsx)(Xe,{$size:ce,children:t.items.map(Un)})]},t.id)})]}):(0,m.jsxs)(St,{children:[(0,m.jsxs)(Ct,{$columns:fn,children:[(0,m.jsx)(u,{$checked:X,$partial:!X&&N.size>0,onClick:()=>X?P(new Set):Y(),title:h(X?`select_none`:`select_all`),type:`button`,children:X?(0,m.jsx)(e,{size:10}):N.size>0&&(0,m.jsx)(d,{})}),(0,m.jsxs)(v,{onClick:()=>$(`name`),type:`button`,children:[h(`name`),g(F,`name`)]}),s.includes(`original`)&&(0,m.jsxs)(v,{onClick:()=>$(`original`),type:`button`,children:[h(`original_location`),g(F,`original`)]}),s.includes(`deleted`)&&(0,m.jsxs)(v,{onClick:()=>$(`deleted`),type:`button`,children:[h(`date_deleted`),g(F,`deleted`)]}),s.includes(`size`)&&(0,m.jsxs)(v,{onClick:()=>$(`size`),type:`button`,children:[h(`size`),g(F,`size`)]}),s.includes(`type`)&&(0,m.jsxs)(v,{onClick:()=>$(`type`),type:`button`,children:[h(`type`),g(F,`type`)]}),(0,m.jsx)(`span`,{})]}),(0,m.jsxs)(wt,{onScroll:e=>sn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&P(new Set)},ref:dn,children:[!Jt&&pn&&(0,m.jsx)(Gt,{children:o?.open&&o.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),Ln?(0,m.jsx)(Tt,{onClick:e=>{e.target===e.currentTarget&&P(new Set)},style:{height:V.length*Q},children:(0,m.jsx)(Et,{style:{transform:`translateY(${zn*Q}px)`},children:Bn.map(Hn)})}):Bn.map(Hn)]})]})}),U.mounted&&W.length>0&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Je,{$open:U.expanded,onDoubleClick:R.reset,onPointerDown:R.onPointerDown,onPointerMove:R.onPointerMove,onPointerUp:R.onPointerUp,title:h(`drag_to_resize_double_click_to_reset`)}),(0,m.jsxs)(Ie,{$dragging:R.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":R.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?R.height:0},children:[(0,m.jsxs)(Ge,{children:[yn.length>0&&(0,m.jsx)(u,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?h(`select_none`):h(`select_all`),onClick:e=>{e.stopPropagation(),mn(yn)},title:G.checked?h(`select_none`):h(`select_all`),type:`button`,children:G.checked?(0,m.jsx)(e,{size:10}):G.partial?(0,m.jsx)(d,{}):null}),h(`preview`),(0,m.jsx)(Le,{children:W.length})]}),(0,m.jsx)(Ue,{children:vn.map(t=>{let n=t.items.map(e=>e.id),r=hn(n);return(0,m.jsxs)(We,{children:[(0,m.jsxs)(Be,{children:[(0,m.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?h(`select_none`):h(`select_all`),onClick:()=>mn(n),title:r.checked?h(`select_none`):h(`select_all`),type:`button`,children:r.checked?(0,m.jsx)(e,{size:10}):r.partial?(0,m.jsx)(d,{}):null}),h(t.label),(0,m.jsx)(Ke,{children:t.items.length}),(0,m.jsx)(Fe,{})]}),(0,m.jsx)(Xe,{$size:ce,children:t.items.map(Un)})]},t.id)})})]})]})]}),rn&&(0,m.jsx)(Ae,{items:Mn,onClose:()=>an(null),x:rn.x,y:rn.y}),(0,m.jsx)(st,{confirmLabel:h(I===`empty`?`empty_the_bin`:I===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:I===`empty`?c(h,Sn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):I===`purge`?h(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):c(h,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>L(null),onConfirm:()=>{I===`empty`?En():I===`purge`?On():Tn()},open:I!==null,title:h(I===`empty`?`empty_the_recycle_bin`:I===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){nn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return nt(`yafm.recycle.sort`,n),n})}}function pt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return ht(e)}}function mt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?h.compare(String(e),String(t)):dt.compare(String(e),String(t))}function g(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function ht(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function gt({entry:e,size:t=18,near:n=!0}){let i=xe(n?e.originalPath:null,e.isDirectory,t>32);return(0,m.jsx)(b,{$size:t,children:i?(0,m.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,m.jsx)(r,{size:t}):(0,m.jsx)(o,{size:t})})}function _(e){let[t,n]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function _t({active:e}){let t=re();return(0,m.jsxs)($e,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,m.jsx)(Qe,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function vt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:te,onMenu:ne}){let a=(0,p.useRef)(null),re=_(a),[ie,ae]=(0,p.useState)(!1),o=!e.isDirectory&&e.hasContent&&re?e.contentPath||e.originalPath:null,s=ve(o,192,e.deleted),oe=s!==null&&!ie;return(0,m.jsxs)(He,{$busy:r&&!i,$current:i,$dim:!1,$image:oe,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:ne,onDoubleClick:te,ref:a,title:e.originalPath||e.name,children:[(0,m.jsx)(Pe,{children:oe?(0,m.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ae(!0),src:s}):(0,m.jsx)(Re,{children:(0,m.jsx)(gt,{entry:e,near:re,size:Ne(t)})})}),(0,m.jsxs)(kt,{children:[(0,m.jsx)(Ze,{children:e.name}),r&&(0,m.jsx)(_t,{active:i})]})]})}var yt=a.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,bt=a(f)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,xt=a(f)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,St=a.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Ct=a.div`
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
`,v=a.button`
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
`,wt=a.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Tt=a.div`
    position: relative;
`,Et=a.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Dt=a.div`
    display: grid;
    grid-template-columns: ${({$columns:e})=>e};
    gap: 14px;
    align-items: center;
    height: ${({$height:e})=>e}px;
    padding: 8px 12px;
    border: 1px solid ${({$active:e,$checked:t})=>e?`rgba(var(--accent-rgb), 0.55)`:t?`rgba(var(--accent-rgb), 0.38)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$active:e,$checked:t})=>e?`rgba(var(--accent-rgb), 0.14)`:t?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    box-shadow: ${({$active:e})=>e?`inset 3px 0 0 var(--accent-primary)`:`none`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$orphan:e,$busy:t,$active:n})=>n?1:t?.55:e?.72:1};
    cursor: default;
    user-select: none;
    box-sizing: border-box;
    transition: background 110ms ease, border-color 110ms ease, opacity 110ms ease, color 110ms ease, box-shadow 110ms ease;

    &:hover {
        border-color: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
        background: ${({$active:e,$checked:t})=>e?`rgba(var(--accent-rgb), 0.14)`:t?`rgba(var(--accent-rgb), 0.1)`:`var(--bg-card-hover)`};
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`,y=a.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ot=a(y)`
    display: flex;
    align-items: center;
    gap: 9px;
`,kt=a(ze)`
    user-select: none;
`,b=a.span`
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
`,At=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,jt=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Mt=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Nt=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Pt=a.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Ft=a.button`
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
`,It=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Lt=a.p`
    max-height: 140px;
    margin: 0;
    padding: 8px 22px;
    overflow: auto;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
    white-space: pre-wrap;
    word-break: break-all;
    user-select: text;
`,Rt=a.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,zt=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Bt=a.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Vt=a.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Ht=a.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ut=a.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Wt=a.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,Gt=a.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{ft as RecycleView};