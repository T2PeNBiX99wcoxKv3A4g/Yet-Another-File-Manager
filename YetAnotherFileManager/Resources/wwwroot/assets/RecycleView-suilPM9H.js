import{D as e,G as t,J as n,Lt as r,P as i,Rt as ee,U as te,Z as ne,cn as re,fn as a,gn as o,ln as s,lt as ie,q as c,ut as ae,vn as oe,xn as se}from"./panel-D-Okw_1B.js";import{K as ce,L as l,S as le,u as ue,w as de,y as fe}from"./theme-ptHdRh7y.js";import{A as pe,C as me,D as he,Et as ge,F as _e,M as ve,St as ye,c as be,s as xe,z as Se}from"./files-z_8hUU7X.js";import{A as Ce,i as u}from"./dialogs-dQxtdIqo.js";import{a as we,c as Te,i as Ee,l as De,n as Oe,r as ke,s as Ae,t as je}from"./grouping-CzunbjXA.js";import{C as Me,E as Ne,T as Pe,_ as Fe,a as Ie,b as Le,d as Re,f as ze,g as Be,h as Ve,i as He,l as d,m as Ue,n as We,o as Ge,p as Ke,r as qe,s as Je,t as f,u as Ye,v as Xe,w as Ze}from"./EntryTiles-XewJs2B-.js";import{a as Qe,r as $e,t as et}from"./atoms-CjOsY9U5.js";import{a as tt,l as nt,r as rt}from"./storage-_erwBB7U.js";import{t as it}from"./textSearch-_ZbaD20H.js";import{n as p,r as at}from"./main-V6Jhi_ia.js";import{t as ot}from"./ConfirmDialog-DwojkkD3.js";var st=ce();oe();var m=se(oe(),1),h=s(),ct=e=>(0,h.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,h.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,h.jsx)(`path`,{d:`M4 4v6h6`})]}),lt=38,ut=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),g=new Intl.Collator(void 0,{sensitivity:`base`});function dt({onOpenLocation:o,find:s,columns:c,mode:oe,gridSize:se,iconSize:ce,showPreview:ge,imageStripHeight:ye,onImageStripHeight:Fe,onSearchMatches:Le,selectMatchesToken:Be,onShowDetails:Ve,onPreviewChange:Xe,platform:Ze,toolbarSlot:$e,onStatusChange:ut}){let g=re(),dt=we(`recycle`),v=Ze===`windows`,[b,Ot]=(0,m.useState)([]),[x,S]=(0,m.useState)([]),[Gt,C]=(0,m.useState)(!1),[Kt,w]=(0,m.useState)(null),[qt,Jt]=(0,m.useState)(!0),[T,E]=(0,m.useState)(!1),[Yt,Xt]=(0,m.useState)(null),[D,Zt]=(0,m.useState)(!1),[Qt,O]=(0,m.useState)(()=>new Set),[k,A]=(0,m.useState)(null),[$t,j]=(0,m.useState)(null),M=(0,m.useRef)(null),[N,P]=(0,m.useState)(()=>new Set),[en,tn]=(0,m.useState)(null),[F,nn]=(0,m.useState)(()=>{let e=rt(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[rn,an]=(0,m.useState)(null),[I,L]=(0,m.useState)(null),[on,sn]=(0,m.useState)(0),[cn,ln]=(0,m.useState)(600),R=Pe(ye,Fe),un=(0,m.useRef)(null),dn=(0,m.useRef)(null),fn=(0,m.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...c.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...c.includes(`deleted`)?[`150px`]:[],...c.includes(`size`)?[`90px`]:[],...c.includes(`type`)?[`80px`]:[],`58px`].join(` `),[c]),z=(0,m.useCallback)(async()=>{Jt(!0),Xt(null);try{Ot(await he(D))}catch(e){Xt(fe(e))}finally{Jt(!1)}},[D]),B=(0,m.useCallback)(async()=>{try{Ot(await he(D))}catch{}},[D]);(0,m.useEffect)(()=>{z()},[z]),(0,m.useEffect)(()=>{if(!a.available)return;let e=a.on(e=>{e.type===`recycle.changed`&&B()}),t=()=>void B();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[B]),(0,m.useEffect)(()=>ue(`fs.recycle.progress`,e=>{(M.current===`empty`||M.current===`delete`)&&A({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,m.useEffect)(()=>{if(!a.available)return;let e=!0,t;return ve().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||B()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[B]),(0,m.useEffect)(()=>{let e=dn.current;if(!e)return;let t=()=>ln(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,m.useEffect)(()=>{D||(S([]),C(!1),w(null))},[D]),(0,m.useEffect)(()=>{P(e=>{let t=new Set(b.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[b]);let V=(0,m.useMemo)(()=>{let e=new Set(b.map(e=>e.id)),t=[...b,...x.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,ft(e,F.column));return t.sort((e,t)=>{let r=pt(n.get(e),n.get(t),F.column);return F.descending?-r:r})},[b,x,F]),H=(0,m.useMemo)(()=>!s?.open||s.query.trim().length===0?V:V.filter(e=>nt(e.name,s)||nt(e.originalPath,s)),[V,s?.open,s?.query,s?.matchCase,s?.regex]),pn=s?.open&&s.query.trim().length>0?H.length===0:V.length===0,mn=(0,m.useCallback)(e=>{P(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),hn=e=>{let t=e.reduce((e,t)=>e+ +!!N.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},gn=(0,m.useMemo)(()=>V.some(e=>!e.isDirectory&&e.hasContent&&De(e.name)),[V]),U=Ne(ge&&oe===`list`&&gn),W=(0,m.useMemo)(()=>ge||U.mounted?V.filter(e=>!e.isDirectory&&e.hasContent&&De(e.name)):[],[V,ge,U.mounted]),_n=(0,m.useMemo)(()=>ke(V,je,e=>e),[V]),vn=(0,m.useMemo)(()=>ke(W,Oe,e=>e),[W]),yn=(0,m.useMemo)(()=>W.map(e=>e.id),[W]),G=hn(yn),bn=(0,m.useRef)(null);it(bn,s??null,`[data-search-block]`,Le??(()=>void 0),[V]),(0,m.useEffect)(()=>{P(new Set)},[s?.open,s?.query,s?.matchCase,s?.regex]),(0,m.useEffect)(()=>{Be&&P(new Set(H.map(e=>e.id)))},[Be]);let K=(0,m.useMemo)(()=>V.filter(e=>N.has(e.id)),[V,N]),xn=D&&v&&Gt&&x.some(e=>e.isOrphan&&!e.removable),Sn=(0,m.useMemo)(()=>V.filter(e=>e.removable||xn&&e.isOrphan),[xn,V]),q=K.filter(e=>e.removable&&!e.isOrphan),J=K.filter(e=>e.removable),Cn=(e,t)=>{let n=t.ctrlKey||t.metaKey;P(r=>{if(t.shiftKey&&en){let t=V.findIndex(e=>e.id===en),i=V.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),te=Math.max(t,i);for(let t=ee;t<=te;t++)e.add(V[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),tn(e.id)},Y=(0,m.useCallback)(()=>P(new Set(H.map(e=>e.id))),[H]),X=H.length>0&&H.every(e=>N.has(e.id)),wn=(0,m.useCallback)(async()=>{let e=q.map(e=>e.id);if(e.length!==0){E(!0);try{let t=await _e(e);!t.ok&&!t.cancelled&&await u(l(g,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await z()}finally{E(!1)}}},[z,q,g]),Tn=(0,m.useCallback)(async()=>{let e=J.map(e=>e.id);if(L(null),e.length!==0){M.current=`delete`,j(`delete`),O(new Set(e)),A({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),E(!0);try{let t=await xe(e);!t.ok&&!t.cancelled&&await u(l(g,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await z()}catch(e){await u(fe(e))}finally{M.current=null,O(new Set),A(null),j(null),E(!1)}}},[J,z,g]),En=async()=>{L(null);let e=xn,t=Sn.map(e=>e.id);M.current=`empty`,j(`empty`),O(new Set(t)),A({done:0,total:t.length,id:null,name:null,filesDone:0,filesTotal:0}),E(!0);try{let t=await be(D,e),n=t.remaining??[];if(!t.ok&&t.failed&&await u(l(g,t.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:t.failed})),n.length>0){if(e){let e=n.filter(e=>!e.removable);S(e),C(e.length>0)}w(`${g(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`)}else e&&t.ok&&(S([]),C(!1),w(null));P(new Set),await z()}catch(e){await u(fe(e))}finally{M.current=null,O(new Set),A(null),j(null),E(!1)}},Dn=async()=>{if(v){E(!0),w(null);try{let e=await me();if(e.cancelled){w(`Elevation was declined — nothing was read.`);return}if(e.failed){w(`The elevated helper could not produce a report. Try again.`);return}S(e.entries),C(!0)}finally{E(!1)}}},On=async()=>{if(!v)return;let e=V.filter(e=>e.isOrphan).map(e=>e.id);M.current=`purge`,j(`purge`),O(new Set(e)),A(null),E(!0),L(null);try{let e=await pe();e.cancelled?w(`Elevation was declined — nothing was removed.`):e.failed?w(`The elevated helper could not produce a report. Try again.`):e.ok?(S([]),C(!1),w(null)):(S(e.remaining),C(e.remaining.length>0),w(e.remaining.length>0?`${g(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:g(`some_items_could_not_be_deleted`))),await z()}catch(e){w(fe(e))}finally{M.current=null,O(new Set),A(null),j(null),E(!1)}},kn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));o(t>0?e.originalPath.slice(0,t):e.originalPath)},An=e=>{Te(e.originalPath)},jn=(e,t)=>{e.preventDefault(),t&&!N.has(t.id)&&P(new Set([t.id])),an({x:e.clientX,y:e.clientY})};(0,m.useEffect)(()=>(Ee(`recycle`,N.size>0?(e,t)=>an({x:e,y:t}):null),()=>Ee(`recycle`,null)),[N]),(0,m.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Y()):e.key===`delete`?(e.preventDefault(),J.length>0&&L(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),wn()):e.key===`Escape`&&(P(new Set),an(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,wn,Y]);let Mn=[{label:g(`restore`),icon:(0,h.jsx)(ct,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void wn()},{label:g(`delete_permanently`),icon:(0,h.jsx)(r,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>L(`delete`)},{label:g(`properties`),icon:(0,h.jsx)(ne,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?Se(e.id):Ce([e.contentPath]))}},{label:g(`open_original_location`),icon:(0,h.jsx)(n,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&kn(e)}},{label:g(`copy_original_path`),icon:(0,h.jsx)(i,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&An(e)}},{label:g(`select_all`),separatorBefore:!0,onSelect:Y}],Z=K.length>0?K[0]:null,Nn=Z?{name:Z.name,path:Z.contentPath||Z.originalPath,isDirectory:Z.isDirectory,size:Z.size,modified:Z.deleted,fields:[{label:g(`type`),value:g(mt(Z))},{label:g(`original_location`),value:Z.originalPath||`—`},{label:g(`date_deleted`),value:de(Z.deleted),time:Z.deleted},{label:g(`size`),value:Z.isDirectory?`—`:le(Z.size)},...Z.owner?[{label:g(`owner`),value:Z.owner}]:[],{label:g(`status`),value:Z.isOrphan?g(Z.hasContent?`record_missing`:`metadata_only`):Z.removable?g(`restorable`):g(`other_profile`)}]}:null,Pn=K.length>1?l(g,K.length,`k_1_item_selected`,`count_items_selected`):void 0,Fn=(0,m.useRef)(``);(0,m.useEffect)(()=>{let e=`${Nn?.path??``}|${Nn?.modified??0}|${Pn??``}`;Fn.current!==e&&(Fn.current=e,Xe?.(Nn,Pn))},[Nn,Pn,Xe]);let In=qt?g(`reading`):l(g,V.length,`k_1_item`,`count_items`)+(N.size>0?` · ${g(`count_selected`,{count:N.size})}`:``);(0,m.useEffect)(()=>{ut?.(In)},[In,ut]);let Q=Math.max(lt,ce+20),Ln=!(s?.open&&s.query.trim().length>0)&&V.length>80,Rn=Math.max(1,Math.ceil(Math.max(cn,Q*8)/Q)),zn=Ln?Math.min(Math.max(0,Math.floor(on/Q)-4),Math.max(0,V.length-Rn)):0,Bn=Ln?V.slice(zn,Math.min(V.length,zn+Rn+8)):V,Vn=k?.id??null,Hn=t=>{let n=Qt.has(t.id),i=n&&Vn===t.id;return(0,h.jsxs)(Et,{$active:i,$busy:n,$checked:N.has(t.id),$columns:fn,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>Cn(t,e),onContextMenu:e=>jn(e,t),onDoubleClick:()=>{P(new Set([t.id])),tn(t.id),Ve?.()},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,h.jsx)(Ye,{$checked:N.has(t.id),onClick:e=>{e.stopPropagation(),mn([t.id])},onDoubleClick:e=>e.stopPropagation(),title:N.has(t.id)?g(`deselect`):g(`select`),type:`button`,children:N.has(t.id)&&(0,h.jsx)(e,{size:10})}),(0,h.jsxs)(Dt,{children:[(0,h.jsx)(ht,{entry:t,size:ce}),(0,h.jsx)(`span`,{children:t.name}),n&&(0,h.jsx)(gt,{active:i}),t.isOrphan&&(0,h.jsx)(et,{tone:`amber`,children:g(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,h.jsx)(et,{children:g(`other_profile`)})]}),c.includes(`original`)&&(0,h.jsx)(kt,{children:t.originalPath||`—`}),c.includes(`deleted`)&&(0,h.jsx)(At,{children:de(t.deleted)}),c.includes(`size`)&&(0,h.jsx)(jt,{children:t.isDirectory?`—`:le(t.size)}),c.includes(`type`)&&(0,h.jsx)(Mt,{children:g(mt(t))}),(0,h.jsxs)(Nt,{children:[t.removable&&!t.isOrphan&&(0,h.jsx)(Pt,{onClick:e=>{e.stopPropagation(),_e([t.id]).then(z)},title:g(`restore_to_its_original_folder`),type:`button`,children:(0,h.jsx)(ct,{})}),t.removable&&(0,h.jsx)(Pt,{$danger:!0,onClick:e=>{e.stopPropagation(),P(new Set([t.id])),L(`delete`)},title:t.isOrphan&&!t.hasContent?g(`remove_the_leftover_record`):g(`delete_permanently`),type:`button`,children:(0,h.jsx)(r,{size:13})})]})]},t.id)},Un=e=>{let t=Qt.has(e.id);return(0,h.jsx)(_t,{active:t&&Vn===e.id,deleting:t,entry:e,gridSize:se,onMenu:t=>jn(t,e),onSelect:t=>Cn(e,t),onShow:()=>{P(new Set([e.id])),tn(e.id),Ve?.()},selected:N.has(e.id)},e.id)},Wn=!!(k&&k.filesTotal&&k.filesTotal>0),Gn=Wn?Math.min(100,(k?.filesDone??0)/(k?.filesTotal??1)*100):k&&k.total>0?Math.min(100,k.done/k.total*100):0,Kn=$t===`purge`||!k||!Wn&&k.total===0;return(0,h.jsxs)(vt,{ref:un,onContextMenu:e=>jn(e),children:[$e&&(0,st.createPortal)((0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(at,{}),(0,h.jsx)(yt,{$on:D,onClick:()=>Zt(e=>!e),title:g(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,h.jsx)(t,{size:16})}),D&&v&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(p,{disabled:T||Gt,onClick:()=>void Dn(),title:g(Gt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,h.jsx)(ie,{size:16})}),Gt&&x.length>0&&(0,h.jsx)(bt,{disabled:T,onClick:()=>L(`purge`),title:g(`delete_every_orphan`),type:`button`,children:(0,h.jsx)(te,{size:16})})]}),(0,h.jsx)(p,{disabled:T||q.length===0,onClick:()=>void wn(),title:g(`restore`),type:`button`,children:(0,h.jsx)(ct,{height:16,width:16})}),(0,h.jsx)(bt,{disabled:T||J.length===0,onClick:()=>L(`delete`),title:g(`delete`),type:`button`,children:(0,h.jsx)(r,{size:16})}),(0,h.jsx)(bt,{disabled:T||Sn.length===0,onClick:()=>L(`empty`),title:g(`empty`),type:`button`,children:(0,h.jsx)(ee,{size:16})}),dt.available&&(0,h.jsx)(p,{onClick:e=>dt.open(e.clientX,e.clientY),title:g(`selection_menu`),type:`button`,children:(0,h.jsx)(ae,{size:16})})]}),$e),$t&&(0,h.jsxs)(Lt,{children:[(0,h.jsx)(Qe,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,h.jsxs)(Rt,{children:[(0,h.jsxs)(zt,{children:[(0,h.jsx)(`span`,{children:g($t===`purge`?`purging_orphaned_recycle_bin_records`:$t===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),k&&(0,h.jsxs)(Bt,{children:[`${k.done} / ${k.total}`,Wn?` · ${k.filesDone??0} / ${k.filesTotal??0}`:``]}),k?.name&&(0,h.jsx)(Vt,{children:k.name})]}),(0,h.jsx)(Ht,{children:(0,h.jsx)(Ut,{$indeterminate:Kn,$percent:Gn})})]})]}),Kt&&(0,h.jsx)(It,{children:Kt}),Yt&&(0,h.jsx)(Wt,{children:Yt}),!Yt&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(Ft,{ref:bn,children:oe===`grid`?(0,h.jsxs)(We,{onClick:e=>{e.target===e.currentTarget&&P(new Set)},children:[V.length>0&&(0,h.jsxs)(Je,{children:[(0,h.jsx)(d,{$checked:X,$partial:!X&&N.size>0,"aria-label":g(X?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),X?P(new Set):Y()},title:g(X?`select_none`:`select_all`),type:`button`,children:X?(0,h.jsx)(e,{size:10}):N.size>0?(0,h.jsx)(f,{}):null}),(0,h.jsx)(`span`,{children:g(X?`select_none`:`select_all`)})]}),!qt&&pn&&(0,h.jsx)(Wt,{children:s?.open&&s.query.trim().length>0?g(`no_matching_items`):g(`the_recycle_bin_is_empty`)}),_n.map(t=>{let n=t.items.map(e=>e.id),r=hn(n);return(0,h.jsxs)(Ge,{children:[(0,h.jsxs)(He,{children:[(0,h.jsx)(d,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?g(`select_none`):g(`select_all`),onClick:()=>mn(n),title:r.checked?g(`select_none`):g(`select_all`),type:`button`,children:r.checked?(0,h.jsx)(e,{size:10}):r.partial?(0,h.jsx)(f,{}):null}),g(t.label),(0,h.jsx)(qe,{children:t.items.length}),(0,h.jsx)(Ie,{})]}),(0,h.jsx)(Me,{$size:se,children:t.items.map(Un)})]},t.id)})]}):(0,h.jsxs)(xt,{children:[(0,h.jsxs)(St,{$columns:fn,children:[(0,h.jsx)(d,{$checked:X,$partial:!X&&N.size>0,onClick:()=>X?P(new Set):Y(),title:g(X?`select_none`:`select_all`),type:`button`,children:X?(0,h.jsx)(e,{size:10}):N.size>0&&(0,h.jsx)(f,{})}),(0,h.jsxs)(y,{onClick:()=>$(`name`),type:`button`,children:[g(`name`),_(F,`name`)]}),c.includes(`original`)&&(0,h.jsxs)(y,{onClick:()=>$(`original`),type:`button`,children:[g(`original_location`),_(F,`original`)]}),c.includes(`deleted`)&&(0,h.jsxs)(y,{onClick:()=>$(`deleted`),type:`button`,children:[g(`date_deleted`),_(F,`deleted`)]}),c.includes(`size`)&&(0,h.jsxs)(y,{onClick:()=>$(`size`),type:`button`,children:[g(`size`),_(F,`size`)]}),c.includes(`type`)&&(0,h.jsxs)(y,{onClick:()=>$(`type`),type:`button`,children:[g(`type`),_(F,`type`)]}),(0,h.jsx)(`span`,{})]}),(0,h.jsxs)(Ct,{onScroll:e=>sn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&P(new Set)},ref:dn,children:[!qt&&pn&&(0,h.jsx)(Wt,{children:s?.open&&s.query.trim().length>0?g(`no_matching_items`):g(`the_recycle_bin_is_empty`)}),Ln?(0,h.jsx)(wt,{onClick:e=>{e.target===e.currentTarget&&P(new Set)},style:{height:V.length*Q},children:(0,h.jsx)(Tt,{style:{transform:`translateY(${zn*Q}px)`},children:Bn.map(Hn)})}):Bn.map(Hn)]})]})}),U.mounted&&W.length>0&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(Re,{$open:U.expanded,onDoubleClick:R.reset,onPointerDown:R.onPointerDown,onPointerMove:R.onPointerMove,onPointerUp:R.onPointerUp,title:g(`drag_to_resize_double_click_to_reset`)}),(0,h.jsxs)(ze,{$dragging:R.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":R.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?R.height:0},children:[(0,h.jsxs)(Ue,{children:[yn.length>0&&(0,h.jsx)(d,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?g(`select_none`):g(`select_all`),onClick:e=>{e.stopPropagation(),mn(yn)},title:G.checked?g(`select_none`):g(`select_all`),type:`button`,children:G.checked?(0,h.jsx)(e,{size:10}):G.partial?(0,h.jsx)(f,{}):null}),g(`preview`),(0,h.jsx)(Ke,{children:W.length})]}),(0,h.jsx)(We,{children:vn.map(t=>{let n=t.items.map(e=>e.id),r=hn(n);return(0,h.jsxs)(Ge,{children:[(0,h.jsxs)(He,{children:[(0,h.jsx)(d,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?g(`select_none`):g(`select_all`),onClick:()=>mn(n),title:r.checked?g(`select_none`):g(`select_all`),type:`button`,children:r.checked?(0,h.jsx)(e,{size:10}):r.partial?(0,h.jsx)(f,{}):null}),g(t.label),(0,h.jsx)(qe,{children:t.items.length}),(0,h.jsx)(Ie,{})]}),(0,h.jsx)(Me,{$size:se,children:t.items.map(Un)})]},t.id)})})]})]})]}),rn&&(0,h.jsx)(Ae,{items:Mn,onClose:()=>an(null),x:rn.x,y:rn.y}),(0,h.jsx)(ot,{confirmLabel:g(I===`empty`?`empty_the_bin`:I===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:I===`empty`?l(g,Sn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):I===`purge`?g(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):l(g,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>L(null),onConfirm:()=>{I===`empty`?En():I===`purge`?On():Tn()},open:I!==null,title:g(I===`empty`?`empty_the_recycle_bin`:I===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){nn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return tt(`yafm.recycle.sort`,n),n})}}function ft(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return mt(e)}}function pt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?g.compare(String(e),String(t)):ut.compare(String(e),String(t))}function _(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function mt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function ht({entry:e,size:t=18,near:r=!0}){let i=ye(r?e.originalPath:null,e.isDirectory,t>32);return(0,h.jsx)(x,{$size:t,children:i?(0,h.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,h.jsx)(n,{size:t}):(0,h.jsx)(c,{size:t})})}function v(e){let[t,n]=(0,m.useState)(!1);return(0,m.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function gt({active:e}){let t=re();return(0,h.jsxs)($e,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,h.jsx)(Qe,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function _t({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:te,onMenu:ne}){let re=(0,m.useRef)(null),a=v(re),[o,s]=(0,m.useState)(!1),ie=!e.isDirectory&&e.hasContent&&a?e.contentPath||e.originalPath:null,c=ge(ie,192,e.deleted),ae=c!==null&&!o;return(0,h.jsxs)(Ve,{$busy:r&&!i,$current:i,$dim:!1,$image:ae,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:ne,onDoubleClick:te,ref:re,title:e.originalPath||e.name,children:[(0,h.jsx)(Xe,{children:ae?(0,h.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>s(!0),src:c}):(0,h.jsx)(Fe,{children:(0,h.jsx)(ht,{entry:e,near:a,size:Ze(t)})})}),(0,h.jsxs)(Ot,{children:[(0,h.jsx)(Le,{children:e.name}),r&&(0,h.jsx)(gt,{active:i})]})]})}var vt=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,yt=o(p)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,bt=o(p)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,xt=o.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,St=o.div`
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
`,y=o.button`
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
`,Ct=o.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,wt=o.div`
    position: relative;
`,Tt=o.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Et=o.div`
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
`,b=o.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dt=o(b)`
    display: flex;
    align-items: center;
    gap: 9px;
`,Ot=o(Be)`
    user-select: none;
`,x=o.span`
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
`,kt=o(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,At=o(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,jt=o(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Mt=o(b)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Nt=o.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Pt=o.button`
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
`,Ft=o.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,It=o.p`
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
`,Lt=o.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,Rt=o.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,zt=o.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Bt=o.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Vt=o.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ht=o.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Ut=o.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,Wt=o.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{dt as RecycleView};