import{D as e,G as t,It as n,J as r,Lt as i,P as ee,U as te,Z as ne,gn as a,ln as re,lt as ie,pn as ae,q as o,un as s,ut as oe,vn as se,xn as ce}from"./panel-C2XFgkgh.js";import{H as le,N as c,S as ue,b as de,v as fe}from"./scrollbars-TS7cogIQ.js";import{E as pe,F as me,O as he,S as ge,a as _e,dt as ve,j as ye,o as be,st as xe,v as Se}from"./files-gkefBkDq.js";import{A as Ce,i as l}from"./dialogs-DmUivzav.js";import{a as we,c as Te,i as Ee,l as De,n as Oe,r as ke,s as Ae,t as je}from"./grouping-UXHAbDmk.js";import{C as Me,S as Ne,_ as Pe,a as Fe,b as Ie,c as Le,d as Re,f as ze,g as Be,h as Ve,i as He,l as u,m as Ue,n as d,o as We,p as Ge,r as Ke,s as qe,u as Je,v as Ye}from"./dragResize-_pll8EAd.js";import{a as Xe,r as Ze,t as Qe}from"./atoms-bhPFQihN.js";import{t as $e}from"./notifications-C3px5vD9.js";import{a as et,l as tt,r as nt}from"./storage-DLJNkAnr.js";import{t as rt}from"./textSearch-BjuuGntT.js";import{t as it}from"./imageStrip-gdBKzZBt.js";import{n as f,r as at}from"./main-N0IGxvzd.js";import{t as ot}from"./ConfirmDialog-BFLDRERc.js";var st=le();se();var p=ce(se(),1),m=s(),ct=e=>(0,m.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,m.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,m.jsx)(`path`,{d:`M4 4v6h6`})]}),lt=38,ut=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),h=new Intl.Collator(void 0,{sensitivity:`base`});function dt({onOpenLocation:a,find:o,columns:s,mode:se,gridSize:ce,iconSize:le,showPreview:ve,imageStripHeight:xe,onImageStripHeight:Me,onSearchMatches:Pe,selectMatchesToken:Ie,onShowDetails:Be,onPreviewChange:Ve,platform:Ye,toolbarSlot:Ze,onStatusChange:ut}){let h=re(),dt=we(`recycle`),_=Ye===`windows`,[y,Ot]=(0,p.useState)([]),[b,x]=(0,p.useState)([]),[S,C]=(0,p.useState)(!1),[Gt,w]=(0,p.useState)(null),[Kt,qt]=(0,p.useState)(!0),[T,E]=(0,p.useState)(!1),[Jt,Yt]=(0,p.useState)(null),[D,Xt]=(0,p.useState)(!1),[Zt,O]=(0,p.useState)(()=>new Set),[k,A]=(0,p.useState)(null),[Qt,j]=(0,p.useState)(null),M=(0,p.useRef)(null),[N,P]=(0,p.useState)(()=>new Set),[$t,en]=(0,p.useState)(null),[F,tn]=(0,p.useState)(()=>{let e=nt(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[nn,rn]=(0,p.useState)(null),[I,L]=(0,p.useState)(null),[an,on]=(0,p.useState)(0),[sn,cn]=(0,p.useState)(600),R=it(xe,Me),ln=(0,p.useRef)(null),un=(0,p.useRef)(null),dn=(0,p.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...s.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...s.includes(`deleted`)?[`150px`]:[],...s.includes(`size`)?[`90px`]:[],...s.includes(`type`)?[`80px`]:[],`58px`].join(` `),[s]),z=(0,p.useCallback)(async()=>{qt(!0),Yt(null);try{Ot(await ge(D))}catch(e){Yt(fe(e))}finally{qt(!1)}},[D]),B=(0,p.useCallback)(async()=>{try{Ot(await ge(D))}catch{}},[D]);(0,p.useEffect)(()=>{z()},[z]),(0,p.useEffect)(()=>{if(!ae.available)return;let e=ae.on(e=>{e.type===`recycle.changed`&&B()}),t=()=>void B();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[B]),(0,p.useEffect)(()=>$e(`fs.recycle.progress`,e=>{(M.current===`empty`||M.current===`delete`)&&A({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,p.useEffect)(()=>{if(!ae.available)return;let e=!0,t;return he().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||B()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[B]),(0,p.useEffect)(()=>{let e=un.current;if(!e)return;let t=()=>cn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,p.useEffect)(()=>{D||(x([]),C(!1),w(null))},[D]),(0,p.useEffect)(()=>{P(e=>{let t=new Set(y.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[y]);let V=(0,p.useMemo)(()=>{let e=new Set(y.map(e=>e.id)),t=[...y,...b.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,ft(e,F.column));return t.sort((e,t)=>{let r=pt(n.get(e),n.get(t),F.column);return F.descending?-r:r})},[y,b,F]),H=(0,p.useMemo)(()=>!o?.open||o.query.trim().length===0?V:V.filter(e=>tt(e.name,o)||tt(e.originalPath,o)),[V,o?.open,o?.query,o?.matchCase,o?.regex]),fn=o?.open&&o.query.trim().length>0?H.length===0:V.length===0,pn=(0,p.useCallback)(e=>{P(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),mn=e=>{let t=e.reduce((e,t)=>e+ +!!N.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},U=(0,p.useMemo)(()=>ve?V.filter(e=>!e.isDirectory&&e.hasContent&&De(e.name)):[],[V,ve]),hn=(0,p.useMemo)(()=>ke(V,je,e=>e),[V]),gn=(0,p.useMemo)(()=>ke(U,Oe,e=>e),[U]),_n=(0,p.useMemo)(()=>U.map(e=>e.id),[U]),W=mn(_n),vn=(0,p.useRef)(null);rt(vn,o??null,`[data-search-block]`,Pe??(()=>void 0),[V]),(0,p.useEffect)(()=>{P(new Set)},[o?.open,o?.query,o?.matchCase,o?.regex]),(0,p.useEffect)(()=>{Ie&&P(new Set(H.map(e=>e.id)))},[Ie]);let G=(0,p.useMemo)(()=>V.filter(e=>N.has(e.id)),[V,N]),yn=D&&_&&S&&b.some(e=>e.isOrphan&&!e.removable),bn=(0,p.useMemo)(()=>V.filter(e=>e.removable||yn&&e.isOrphan),[yn,V]),K=G.filter(e=>e.removable&&!e.isOrphan),q=G.filter(e=>e.removable),xn=(e,t)=>{let n=t.ctrlKey||t.metaKey;P(r=>{if(t.shiftKey&&$t){let t=V.findIndex(e=>e.id===$t),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),te=Math.max(t,i);for(let t=ee;t<=te;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),en(e.id)},J=(0,p.useCallback)(()=>P(new Set(H.map(e=>e.id))),[H]),Y=H.length>0&&H.every(e=>N.has(e.id)),Sn=(0,p.useCallback)(async()=>{let e=K.map(e=>e.id);if(e.length!==0){E(!0);try{let t=await ye(e);!t.ok&&!t.cancelled&&await l(c(h,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await z()}finally{E(!1)}}},[z,K,h]),Cn=(0,p.useCallback)(async()=>{let e=q.map(e=>e.id);if(L(null),e.length!==0){M.current=`delete`,j(`delete`),O(new Set(e)),A({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),E(!0);try{let t=await _e(e);!t.ok&&!t.cancelled&&await l(c(h,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await z()}catch(e){await l(fe(e))}finally{M.current=null,O(new Set),A(null),j(null),E(!1)}}},[q,z,h]),wn=async()=>{L(null);let e=yn,t=bn.map(e=>e.id);M.current=`empty`,j(`empty`),O(new Set(t)),A({done:0,total:t.length,id:null,name:null,filesDone:0,filesTotal:0}),E(!0);try{let t=await be(D,e),n=t.remaining??[];if(!t.ok&&t.failed&&await l(c(h,t.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:t.failed})),n.length>0){if(e){let e=n.filter(e=>!e.removable);x(e),C(e.length>0)}w(`${h(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`)}else e&&t.ok&&(x([]),C(!1),w(null));P(new Set),await z()}catch(e){await l(fe(e))}finally{M.current=null,O(new Set),A(null),j(null),E(!1)}},Tn=async()=>{if(_){E(!0),w(null);try{let e=await Se();if(e.cancelled){w(`Elevation was declined — nothing was read.`);return}if(e.failed){w(`The elevated helper could not produce a report. Try again.`);return}x(e.entries),C(!0)}finally{E(!1)}}},En=async()=>{if(!_)return;let e=V.filter(e=>e.isOrphan).map(e=>e.id);M.current=`purge`,j(`purge`),O(new Set(e)),A(null),E(!0),L(null);try{let e=await pe();e.cancelled?w(`Elevation was declined — nothing was removed.`):e.failed?w(`The elevated helper could not produce a report. Try again.`):e.ok?(x([]),C(!1),w(null)):(x(e.remaining),C(e.remaining.length>0),w(e.remaining.length>0?`${h(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:h(`some_items_could_not_be_deleted`))),await z()}catch(e){w(fe(e))}finally{M.current=null,O(new Set),A(null),j(null),E(!1)}},Dn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));a(t>0?e.originalPath.slice(0,t):e.originalPath)},On=e=>{Te(e.originalPath)},kn=(e,t)=>{e.preventDefault(),t&&!N.has(t.id)&&P(new Set([t.id])),rn({x:e.clientX,y:e.clientY})};(0,p.useEffect)(()=>(Ee(`recycle`,N.size>0?(e,t)=>rn({x:e,y:t}):null),()=>Ee(`recycle`,null)),[N]),(0,p.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),J()):e.key===`delete`?(e.preventDefault(),q.length>0&&L(`delete`)):e.key===`Enter`&&K.length>0?(e.preventDefault(),Sn()):e.key===`Escape`&&(P(new Set),rn(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[q.length,K.length,Sn,J]);let An=[{label:h(`restore`),icon:(0,m.jsx)(ct,{width:14,height:14}),disabled:K.length===0,onSelect:()=>void Sn()},{label:h(`delete_permanently`),icon:(0,m.jsx)(n,{size:14}),danger:!0,disabled:q.length===0,onSelect:()=>L(`delete`)},{label:h(`properties`),icon:(0,m.jsx)(ne,{size:14}),disabled:G.length!==1||!_&&!G[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=G;e&&(_?me(e.id):Ce([e.contentPath]))}},{label:h(`open_original_location`),icon:(0,m.jsx)(r,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&Dn(e)}},{label:h(`copy_original_path`),icon:(0,m.jsx)(ee,{size:14}),disabled:G.length!==1,onSelect:()=>{let[e]=G;e&&On(e)}},{label:h(`select_all`),separatorBefore:!0,onSelect:J}],X=G.length>0?G[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:h(`type`),value:h(mt(X))},{label:h(`original_location`),value:X.originalPath||`—`},{label:h(`date_deleted`),value:ue(X.deleted),time:X.deleted},{label:h(`size`),value:X.isDirectory?`—`:de(X.size)},...X.owner?[{label:h(`owner`),value:X.owner}]:[],{label:h(`status`),value:X.isOrphan?h(X.hasContent?`record_missing`:`metadata_only`):X.removable?h(`restorable`):h(`other_profile`)}]}:null,jn=G.length>1?c(h,G.length,`k_1_item_selected`,`count_items_selected`):void 0,Mn=(0,p.useRef)(``);(0,p.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${jn??``}`;Mn.current!==e&&(Mn.current=e,Ve?.(Z,jn))},[Z,jn,Ve]);let Nn=Kt?h(`reading`):c(h,V.length,`k_1_item`,`count_items`)+(N.size>0?` · ${h(`count_selected`,{count:N.size})}`:``);(0,p.useEffect)(()=>{ut?.(Nn)},[Nn,ut]);let Q=Math.max(lt,le+20),Pn=!(o?.open&&o.query.trim().length>0)&&V.length>80,Fn=Math.max(1,Math.ceil(Math.max(sn,Q*8)/Q)),In=Pn?Math.min(Math.max(0,Math.floor(an/Q)-4),Math.max(0,V.length-Fn)):0,Ln=Pn?V.slice(In,Math.min(V.length,In+Fn+8)):V,Rn=k?.id??null,zn=t=>{let r=Zt.has(t.id),i=r&&Rn===t.id;return(0,m.jsxs)(Et,{$active:i,$busy:r,$checked:N.has(t.id),$columns:dn,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>xn(t,e),onContextMenu:e=>kn(e,t),onDoubleClick:()=>{P(new Set([t.id])),en(t.id),Be?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,m.jsx)(Je,{$checked:N.has(t.id),onClick:e=>{e.stopPropagation(),pn([t.id])},onDoubleClick:e=>e.stopPropagation(),title:N.has(t.id)?h(`deselect`):h(`select`),type:`button`,children:N.has(t.id)&&(0,m.jsx)(e,{size:10})}),(0,m.jsxs)(Dt,{children:[(0,m.jsx)(ht,{entry:t,size:le}),(0,m.jsx)(`span`,{children:t.name}),r&&(0,m.jsx)(gt,{active:i}),t.isOrphan&&(0,m.jsx)(Qe,{tone:`amber`,children:h(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,m.jsx)(Qe,{children:h(`other_profile`)})]}),s.includes(`original`)&&(0,m.jsx)(kt,{children:t.originalPath||`—`}),s.includes(`deleted`)&&(0,m.jsx)(At,{children:ue(t.deleted)}),s.includes(`size`)&&(0,m.jsx)(jt,{children:t.isDirectory?`—`:de(t.size)}),s.includes(`type`)&&(0,m.jsx)(Mt,{children:h(mt(t))}),(0,m.jsxs)(Nt,{children:[t.removable&&!t.isOrphan&&(0,m.jsx)(Pt,{onClick:e=>{e.stopPropagation(),ye([t.id]).then(z)},title:h(`restore_to_its_original_folder`),type:`button`,children:(0,m.jsx)(ct,{})}),t.removable&&(0,m.jsx)(Pt,{$danger:!0,onClick:e=>{e.stopPropagation(),P(new Set([t.id])),L(`delete`)},title:t.isOrphan&&!t.hasContent?h(`remove_the_leftover_record`):h(`delete_permanently`),type:`button`,children:(0,m.jsx)(n,{size:13})})]})]},t.id)},Bn=e=>{let t=Zt.has(e.id);return(0,m.jsx)(_t,{active:t&&Rn===e.id,deleting:t,entry:e,gridSize:ce,onMenu:t=>kn(t,e),onSelect:t=>xn(e,t),onShow:()=>{P(new Set([e.id])),en(e.id),Be?.()},selected:N.has(e.id)},e.id)},Vn=!!(k&&k.filesTotal&&k.filesTotal>0),Hn=Vn?Math.min(100,(k?.filesDone??0)/(k?.filesTotal??1)*100):k&&k.total>0?Math.min(100,k.done/k.total*100):0,Un=Qt===`purge`||!k||!Vn&&k.total===0;return(0,m.jsxs)(vt,{ref:ln,onContextMenu:e=>kn(e),children:[Ze&&(0,st.createPortal)((0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(at,{}),(0,m.jsx)(yt,{$on:D,onClick:()=>Xt(e=>!e),title:h(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,m.jsx)(t,{size:16})}),D&&_&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(f,{disabled:T||S,onClick:()=>void Tn(),title:h(S?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,m.jsx)(ie,{size:16})}),S&&b.length>0&&(0,m.jsx)(bt,{disabled:T,onClick:()=>L(`purge`),title:h(`delete_every_orphan`),type:`button`,children:(0,m.jsx)(te,{size:16})})]}),(0,m.jsx)(f,{disabled:T||K.length===0,onClick:()=>void Sn(),title:h(`restore`),type:`button`,children:(0,m.jsx)(ct,{height:16,width:16})}),(0,m.jsx)(bt,{disabled:T||q.length===0,onClick:()=>L(`delete`),title:h(`delete`),type:`button`,children:(0,m.jsx)(n,{size:16})}),(0,m.jsx)(bt,{disabled:T||bn.length===0,onClick:()=>L(`empty`),title:h(`empty`),type:`button`,children:(0,m.jsx)(i,{size:16})}),dt.available&&(0,m.jsx)(f,{onClick:e=>dt.open(e.clientX,e.clientY),title:h(`selection_menu`),type:`button`,children:(0,m.jsx)(oe,{size:16})})]}),Ze),Qt&&(0,m.jsxs)(Lt,{children:[(0,m.jsx)(Xe,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,m.jsxs)(Rt,{children:[(0,m.jsxs)(zt,{children:[(0,m.jsx)(`span`,{children:h(Qt===`purge`?`purging_orphaned_recycle_bin_records`:Qt===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),k&&(0,m.jsxs)(Bt,{children:[`${k.done} / ${k.total}`,Vn?` · ${k.filesDone??0} / ${k.filesTotal??0}`:``]}),k?.name&&(0,m.jsx)(Vt,{children:k.name})]}),(0,m.jsx)(Ht,{children:(0,m.jsx)(Ut,{$indeterminate:Un,$percent:Hn})})]})]}),Gt&&(0,m.jsx)(It,{children:Gt}),Jt&&(0,m.jsx)(Wt,{children:Jt}),!Jt&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Ft,{ref:vn,children:se===`grid`?(0,m.jsxs)(Ke,{onClick:e=>{e.target===e.currentTarget&&P(new Set)},children:[V.length>0&&(0,m.jsxs)(Le,{children:[(0,m.jsx)(u,{$checked:Y,$partial:!Y&&N.size>0,"aria-label":h(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?P(new Set):J()},title:h(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,m.jsx)(e,{size:10}):N.size>0?(0,m.jsx)(d,{}):null}),(0,m.jsx)(`span`,{children:h(Y?`select_none`:`select_all`)})]}),!Kt&&fn&&(0,m.jsx)(Wt,{children:o?.open&&o.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),hn.map(t=>{let n=t.items.map(e=>e.id),r=mn(n);return(0,m.jsxs)(qe,{children:[(0,m.jsxs)(Fe,{children:[(0,m.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?h(`select_none`):h(`select_all`),onClick:()=>pn(n),title:r.checked?h(`select_none`):h(`select_all`),type:`button`,children:r.checked?(0,m.jsx)(e,{size:10}):r.partial?(0,m.jsx)(d,{}):null}),h(t.label),(0,m.jsx)(He,{children:t.items.length}),(0,m.jsx)(We,{})]}),(0,m.jsx)(Ne,{$size:ce,children:t.items.map(Bn)})]},t.id)})]}):(0,m.jsxs)(xt,{children:[(0,m.jsxs)(St,{$columns:dn,children:[(0,m.jsx)(u,{$checked:Y,$partial:!Y&&N.size>0,onClick:()=>Y?P(new Set):J(),title:h(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,m.jsx)(e,{size:10}):N.size>0&&(0,m.jsx)(d,{})}),(0,m.jsxs)(v,{onClick:()=>$(`name`),type:`button`,children:[h(`name`),g(F,`name`)]}),s.includes(`original`)&&(0,m.jsxs)(v,{onClick:()=>$(`original`),type:`button`,children:[h(`original_location`),g(F,`original`)]}),s.includes(`deleted`)&&(0,m.jsxs)(v,{onClick:()=>$(`deleted`),type:`button`,children:[h(`date_deleted`),g(F,`deleted`)]}),s.includes(`size`)&&(0,m.jsxs)(v,{onClick:()=>$(`size`),type:`button`,children:[h(`size`),g(F,`size`)]}),s.includes(`type`)&&(0,m.jsxs)(v,{onClick:()=>$(`type`),type:`button`,children:[h(`type`),g(F,`type`)]}),(0,m.jsx)(`span`,{})]}),(0,m.jsxs)(Ct,{onScroll:e=>on(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&P(new Set)},ref:un,children:[!Kt&&fn&&(0,m.jsx)(Wt,{children:o?.open&&o.query.trim().length>0?h(`no_matching_items`):h(`the_recycle_bin_is_empty`)}),Pn?(0,m.jsx)(wt,{onClick:e=>{e.target===e.currentTarget&&P(new Set)},style:{height:V.length*Q},children:(0,m.jsx)(Tt,{style:{transform:`translateY(${In*Q}px)`},children:Ln.map(zn)})}):Ln.map(zn)]})]})}),ve&&se===`list`&&U.length>0&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Re,{onDoubleClick:R.reset,onPointerDown:R.onPointerDown,onPointerMove:R.onPointerMove,onPointerUp:R.onPointerUp,title:h(`drag_to_resize_double_click_to_reset`)}),(0,m.jsxs)(ze,{"data-preview-strip":``,style:{height:R.height},children:[(0,m.jsxs)(Ue,{children:[_n.length>0&&(0,m.jsx)(u,{$checked:W.checked,$partial:W.partial,"aria-label":W.checked?h(`select_none`):h(`select_all`),onClick:e=>{e.stopPropagation(),pn(_n)},title:W.checked?h(`select_none`):h(`select_all`),type:`button`,children:W.checked?(0,m.jsx)(e,{size:10}):W.partial?(0,m.jsx)(d,{}):null}),h(`preview`),(0,m.jsx)(Ge,{children:U.length})]}),(0,m.jsx)(Ke,{children:gn.map(t=>{let n=t.items.map(e=>e.id),r=mn(n);return(0,m.jsxs)(qe,{children:[(0,m.jsxs)(Fe,{children:[(0,m.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?h(`select_none`):h(`select_all`),onClick:()=>pn(n),title:r.checked?h(`select_none`):h(`select_all`),type:`button`,children:r.checked?(0,m.jsx)(e,{size:10}):r.partial?(0,m.jsx)(d,{}):null}),h(t.label),(0,m.jsx)(He,{children:t.items.length}),(0,m.jsx)(We,{})]}),(0,m.jsx)(Ne,{$size:ce,children:t.items.map(Bn)})]},t.id)})})]})]})]}),nn&&(0,m.jsx)(Ae,{items:An,onClose:()=>rn(null),x:nn.x,y:nn.y}),(0,m.jsx)(ot,{confirmLabel:h(I===`empty`?`empty_the_bin`:I===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:I===`empty`?c(h,bn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):I===`purge`?h(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):c(h,q.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>L(null),onConfirm:()=>{I===`empty`?wn():I===`purge`?En():Cn()},open:I!==null,title:h(I===`empty`?`empty_the_recycle_bin`:I===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){tn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return et(`yafm.recycle.sort`,n),n})}}function ft(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return mt(e)}}function pt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?h.compare(String(e),String(t)):ut.compare(String(e),String(t))}function g(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function mt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function ht({entry:e,size:t=18,near:n=!0}){let i=xe(n?e.originalPath:null,e.isDirectory,t>32);return(0,m.jsx)(b,{$size:t,children:i?(0,m.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,m.jsx)(r,{size:t}):(0,m.jsx)(o,{size:t})})}function _(e){let[t,n]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function gt({active:e}){let t=re();return(0,m.jsxs)(Ze,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,m.jsx)(Xe,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function _t({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:te,onMenu:ne}){let a=(0,p.useRef)(null),re=_(a),[ie,ae]=(0,p.useState)(!1),o=!e.isDirectory&&e.hasContent&&re?e.contentPath||e.originalPath:null,s=ve(o,192,e.deleted),oe=s!==null&&!ie;return(0,m.jsxs)(Ve,{$busy:r&&!i,$current:i,$dim:!1,$image:oe,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:ne,onDoubleClick:te,ref:a,title:e.originalPath||e.name,children:[(0,m.jsx)(Ye,{children:oe?(0,m.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>ae(!0),src:s}):(0,m.jsx)(Pe,{children:(0,m.jsx)(ht,{entry:e,near:re,size:Me(t)})})}),(0,m.jsxs)(Ot,{children:[(0,m.jsx)(Ie,{children:e.name}),r&&(0,m.jsx)(gt,{active:i})]})]})}var vt=a.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,yt=a(f)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,bt=a(f)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,xt=a.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,St=a.div`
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
`,Ct=a.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,wt=a.div`
    position: relative;
`,Tt=a.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Et=a.div`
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
`,Dt=a(y)`
    display: flex;
    align-items: center;
    gap: 9px;
`,Ot=a(Be)`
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
`,kt=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,At=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,jt=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Mt=a(y)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Nt=a.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Pt=a.button`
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
`,Ft=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,It=a.p`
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
`,Lt=a.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,Rt=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,zt=a.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Bt=a.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Vt=a.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ht=a.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Ut=a.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,Wt=a.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{dt as RecycleView};