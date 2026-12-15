import{D as e,G as t,It as n,J as r,Lt as i,P as ee,U as te,Z as ne,_n as a,ln as re,lt as ie,pn as ae,q as o,un as s,ut as oe,vn as c,xn as l}from"./panel-D5xGElg4.js";import{A as u,B as se,C as d,D as ce,Dt as le,E as ue,F as de,Ht as f,I as fe,L as pe,M as me,N as he,O as ge,P as _e,R as ve,T as ye,U as be,V as xe,W as Se,Zt as Ce,at as we,j as Te,jt as Ee,k as De,kt as Oe,lt as ke,w as Ae,x as je,z as Me}from"./scrollbars-B2Js2pWY.js";import{E as Ne,F as Pe,O as Fe,S as Ie,a as Le,dt as Re,j as ze,o as Be,st as Ve,v as He}from"./files-BeIIigDd.js";import{A as Ue,i as p}from"./dialogs-C7jCvqOU.js";import{a as We,c as Ge,i as Ke,l as qe,n as Je,r as Ye,s as Xe,t as Ze}from"./grouping-lVbCb8XG.js";import{C as Qe,n as m,r as $e,z as et}from"./main-yRhQ85de.js";import{a as tt,l as nt,r as rt}from"./storage-DQOfUNUN.js";import{t as it}from"./textSearch-_1fXWtDW.js";var at=Ce(),h=l(c()),g=s(),ot=e=>(0,g.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,g.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,g.jsx)(`path`,{d:`M4 4v6h6`})]}),st=38,ct=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),_=new Intl.Collator(void 0,{sensitivity:`base`});function lt({onOpenLocation:a,find:o,columns:s,mode:c,gridSize:l,iconSize:se,showPreview:fe,imageStripHeight:pe,onImageStripHeight:ve,onSearchMatches:xe,selectMatchesToken:Se,onShowDetails:Ce,onPreviewChange:Me,platform:Re,toolbarSlot:Ve,onStatusChange:ct}){let _=re(),lt=We(`recycle`),y=Re===`windows`,[x,Tt]=(0,h.useState)([]),[Et,Ut]=(0,h.useState)([]),[Wt,Gt]=(0,h.useState)(!1),[Kt,S]=(0,h.useState)(null),[qt,Jt]=(0,h.useState)(!0),[C,w]=(0,h.useState)(!1),[Yt,Xt]=(0,h.useState)(null),[T,Zt]=(0,h.useState)(!1),[E,D]=(0,h.useState)(()=>new Set),[O,k]=(0,h.useState)(null),[Qt,A]=(0,h.useState)(null),j=(0,h.useRef)(null),[M,N]=(0,h.useState)(()=>new Set),[$t,en]=(0,h.useState)(null),[P,tn]=(0,h.useState)(()=>{let e=rt(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[nn,rn]=(0,h.useState)(null),[F,I]=(0,h.useState)(null),[an,on]=(0,h.useState)(0),[sn,cn]=(0,h.useState)(600),L=je(pe,ve),ln=(0,h.useRef)(null),un=(0,h.useRef)(null),dn=(0,h.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...s.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...s.includes(`deleted`)?[`150px`]:[],...s.includes(`size`)?[`90px`]:[],...s.includes(`type`)?[`80px`]:[],`58px`].join(` `),[s]),R=(0,h.useCallback)(async()=>{Jt(!0),Xt(null);try{Tt(await Ie(T))}catch(e){Xt(le(e))}finally{Jt(!1)}},[T]),z=(0,h.useCallback)(async()=>{try{Tt(await Ie(T))}catch{}},[T]);(0,h.useEffect)(()=>{R()},[R]),(0,h.useEffect)(()=>{if(!ae.available)return;let e=ae.on(e=>{e.type===`recycle.changed`&&z()}),t=()=>void z();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[z]),(0,h.useEffect)(()=>et(`fs.recycle.progress`,e=>{(j.current===`empty`||j.current===`delete`)&&k({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,h.useEffect)(()=>{if(!ae.available)return;let e=!0,t;return Fe().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||z()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[z]),(0,h.useEffect)(()=>{let e=un.current;if(!e)return;let t=()=>cn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,h.useEffect)(()=>{T||(Ut([]),Gt(!1),S(null))},[T]),(0,h.useEffect)(()=>{N(e=>{let t=new Set(x.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[x]);let B=(0,h.useMemo)(()=>{let e=new Set(x.map(e=>e.id)),t=[...x,...Et.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,ut(e,P.column));return t.sort((e,t)=>{let r=dt(n.get(e),n.get(t),P.column);return P.descending?-r:r})},[x,Et,P]),V=(0,h.useMemo)(()=>!o?.open||o.query.trim().length===0?B:B.filter(e=>nt(e.name,o)||nt(e.originalPath,o)),[B,o?.open,o?.query,o?.matchCase,o?.regex]),fn=o?.open&&o.query.trim().length>0?V.length===0:B.length===0,pn=(0,h.useCallback)(e=>{N(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),mn=e=>{let t=e.reduce((e,t)=>e+ +!!M.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},H=(0,h.useMemo)(()=>fe?B.filter(e=>!e.isDirectory&&e.hasContent&&qe(e.name)):[],[B,fe]),hn=(0,h.useMemo)(()=>Ye(B,Ze,e=>e),[B]),gn=(0,h.useMemo)(()=>Ye(H,Je,e=>e),[H]),_n=(0,h.useMemo)(()=>H.map(e=>e.id),[H]),U=mn(_n),vn=(0,h.useRef)(null);it(vn,o??null,`[data-search-block]`,xe??(()=>void 0),[B]),(0,h.useEffect)(()=>{N(new Set)},[o?.open,o?.query,o?.matchCase,o?.regex]),(0,h.useEffect)(()=>{Se&&N(new Set(V.map(e=>e.id)))},[Se]);let W=(0,h.useMemo)(()=>B.filter(e=>M.has(e.id)),[B,M]),yn=(0,h.useMemo)(()=>B.filter(e=>e.removable),[B]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable&&!E.has(e.id)),bn=(e,t)=>{if(E.has(e.id))return;let n=t.ctrlKey||t.metaKey;N(r=>{if(t.shiftKey&&$t){let t=B.findIndex(e=>e.id===$t),i=B.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),te=Math.max(t,i);for(let t=ee;t<=te;t++)E.has(B[t].id)||e.add(B[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),en(e.id)},q=(0,h.useCallback)(()=>N(new Set(V.filter(e=>!E.has(e.id)).map(e=>e.id))),[E,V]),J=V.length>0&&V.every(e=>M.has(e.id)),Y=(0,h.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){w(!0);try{let t=await ze(e);!t.ok&&!t.cancelled&&await p(f(_,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),N(new Set),await R()}finally{w(!1)}}},[R,G,_]),xn=(0,h.useCallback)(async()=>{let e=K.map(e=>e.id);if(I(null),e.length!==0){j.current=`delete`,A(`delete`),D(new Set(e)),k({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let t=await Le(e);!t.ok&&!t.cancelled&&await p(f(_,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),N(new Set),await R()}catch(e){await p(le(e))}finally{j.current=null,D(new Set),k(null),A(null),w(!1)}}},[K,R,_]),Sn=async()=>{I(null);let e=yn.map(e=>e.id);j.current=`empty`,A(`empty`),D(new Set(e)),k({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),w(!0);try{let e=await Be(T);!e.ok&&e.failed&&await p(f(_,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),N(new Set),await R()}catch(e){await p(le(e))}finally{j.current=null,D(new Set),k(null),A(null),w(!1)}},Cn=async()=>{if(y){w(!0),S(null);try{let e=await He();if(e.cancelled){S(`Elevation was declined — nothing was read.`);return}if(e.failed){S(`The elevated helper could not produce a report. Try again.`);return}Ut(e.entries),Gt(!0)}finally{w(!1)}}},wn=async()=>{if(!y)return;let e=B.filter(e=>e.isOrphan).map(e=>e.id);j.current=`purge`,A(`purge`),D(new Set(e)),k(null),w(!0),I(null);try{let e=await Ne();e.cancelled?S(`Elevation was declined — nothing was removed.`):e.failed?S(`The elevated helper could not produce a report. Try again.`):e.ok?(Ut([]),Gt(!1),S(null)):(Ut(e.remaining),Gt(e.remaining.length>0),S(e.remaining.length>0?`${_(`some_items_could_not_be_deleted`)}\n${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:_(`some_items_could_not_be_deleted`))),await R()}catch(e){S(le(e))}finally{j.current=null,D(new Set),k(null),A(null),w(!1)}},Tn=e=>{let t=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));a(t>0?e.originalPath.slice(0,t):e.originalPath)},En=e=>{Ge(e.originalPath)},Dn=(e,t)=>{e.preventDefault(),t&&E.has(t.id)||(t&&!M.has(t.id)&&N(new Set([t.id])),rn({x:e.clientX,y:e.clientY}))};(0,h.useEffect)(()=>(Ke(`recycle`,M.size>0?(e,t)=>rn({x:e,y:t}):null),()=>Ke(`recycle`,null)),[M]),(0,h.useEffect)(()=>{let e=e=>{if(C)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&I(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(N(new Set),rn(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[C,K.length,G.length,Y,q]);let On=[{label:_(`restore`),icon:(0,g.jsx)(ot,{width:14,height:14}),disabled:C||G.length===0,onSelect:()=>void Y()},{label:_(`delete_permanently`),icon:(0,g.jsx)(n,{size:14}),danger:!0,disabled:C||K.length===0,onSelect:()=>I(`delete`)},{label:_(`properties`),icon:(0,g.jsx)(ne,{size:14}),disabled:C||W.length!==1||!y&&!W[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&(y?Pe(e.id):Ue([e.contentPath]))}},{label:_(`open_original_location`),icon:(0,g.jsx)(r,{size:14}),disabled:C||W.length!==1,onSelect:()=>{let[e]=W;e&&Tn(e)}},{label:_(`copy_original_path`),icon:(0,g.jsx)(ee,{size:14}),disabled:C||W.length!==1,onSelect:()=>{let[e]=W;e&&En(e)}},{label:_(`select_all`),separatorBefore:!0,disabled:C,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:_(`type`),value:_(ft(X))},{label:_(`original_location`),value:X.originalPath||`—`},{label:_(`date_deleted`),value:Ee(X.deleted),time:X.deleted},{label:_(`size`),value:X.isDirectory?`—`:Oe(X.size)},...X.owner?[{label:_(`owner`),value:X.owner}]:[],{label:_(`status`),value:X.isOrphan?_(X.hasContent?`record_missing`:`metadata_only`):X.removable?_(`restorable`):_(`other_profile`)}]}:null,kn=W.length>1?f(_,W.length,`k_1_item_selected`,`count_items_selected`):void 0,An=(0,h.useRef)(``);(0,h.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${kn??``}`;An.current!==e&&(An.current=e,Me?.(Z,kn))},[Z,kn,Me]);let jn=qt?_(`reading`):f(_,B.length,`k_1_item`,`count_items`)+(M.size>0?` · ${_(`count_selected`,{count:M.size})}`:``);(0,h.useEffect)(()=>{ct?.(jn)},[jn,ct]);let Q=Math.max(st,se+20),Mn=!(o?.open&&o.query.trim().length>0)&&B.length>80,Nn=Math.max(1,Math.ceil(Math.max(sn,Q*8)/Q)),Pn=Mn?Math.min(Math.max(0,Math.floor(an/Q)-4),Math.max(0,B.length-Nn)):0,Fn=Mn?B.slice(Pn,Math.min(B.length,Pn+Nn+8)):B,In=t=>{let r=E.has(t.id);return(0,g.jsxs)(Ct,{$checked:M.has(t.id),$columns:dn,$deleting:r,$height:Q,$orphan:t.isOrphan,"data-search-block":`true`,onClick:e=>bn(t,e),onContextMenu:e=>Dn(e,t),onDoubleClick:()=>{r||(N(new Set([t.id])),en(t.id),Ce?.())},title:[t.originalPath||t.contentPath,t.owner].filter(Boolean).join(` · `),children:[(0,g.jsx)(Te,{$checked:M.has(t.id),disabled:r,onClick:e=>{e.stopPropagation(),r||pn([t.id])},onDoubleClick:e=>e.stopPropagation(),title:M.has(t.id)?_(`deselect`):_(`select`),type:`button`,children:M.has(t.id)&&(0,g.jsx)(e,{size:10})}),(0,g.jsxs)(wt,{children:[(0,g.jsx)(pt,{entry:t,size:se}),(0,g.jsx)(`span`,{children:t.name}),r&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(ke,{duration:700,head:`var(--accent-primary)`,size:11,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,g.jsx)(we,{tone:`amber`,children:_(`deleting`)})]}),t.isOrphan&&(0,g.jsx)(we,{tone:`amber`,children:_(t.hasContent?`record_missing`:`metadata_only`)}),t.owner&&(0,g.jsx)(we,{children:_(`other_profile`)})]}),s.includes(`original`)&&(0,g.jsx)(Dt,{children:t.originalPath||`—`}),s.includes(`deleted`)&&(0,g.jsx)(Ot,{children:Ee(t.deleted)}),s.includes(`size`)&&(0,g.jsx)(kt,{children:t.isDirectory?`—`:Oe(t.size)}),s.includes(`type`)&&(0,g.jsx)(At,{children:_(ft(t))}),(0,g.jsxs)(jt,{children:[t.removable&&!t.isOrphan&&(0,g.jsx)(Mt,{disabled:r,onClick:e=>{e.stopPropagation(),r||ze([t.id]).then(R)},title:_(`restore_to_its_original_folder`),type:`button`,children:(0,g.jsx)(ot,{})}),t.removable&&(0,g.jsx)(Mt,{$danger:!0,disabled:r,onClick:e=>{e.stopPropagation(),r||(N(new Set([t.id])),I(`delete`))},title:t.isOrphan&&!t.hasContent?_(`remove_the_leftover_record`):_(`delete_permanently`),type:`button`,children:(0,g.jsx)(n,{size:13})})]})]},t.id)},Ln=e=>{let t=E.has(e.id);return(0,g.jsx)(mt,{deleting:t,entry:e,gridSize:l,onMenu:t=>Dn(t,e),onSelect:t=>bn(e,t),onShow:()=>{t||(N(new Set([e.id])),en(e.id),Ce?.())},selected:M.has(e.id)},e.id)},Rn=!!(O&&O.filesTotal&&O.filesTotal>0),zn=Rn?Math.min(100,(O?.filesDone??0)/(O?.filesTotal??1)*100):O&&O.total>0?Math.min(100,O.done/O.total*100):0,Bn=Qt===`purge`||!O||!Rn&&O.total===0;return(0,g.jsxs)(ht,{ref:ln,onContextMenu:e=>Dn(e),children:[Ve&&(0,at.createPortal)((0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)($e,{}),(0,g.jsx)(gt,{$on:T,disabled:C,onClick:()=>Zt(e=>!e),title:_(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,g.jsx)(t,{size:16})}),T&&y&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(m,{disabled:C||Wt,onClick:()=>void Cn(),title:_(Wt?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,g.jsx)(ie,{size:16})}),Wt&&Et.length>0&&(0,g.jsx)(_t,{disabled:C,onClick:()=>I(`purge`),title:_(`delete_every_orphan`),type:`button`,children:(0,g.jsx)(te,{size:16})})]}),(0,g.jsx)(m,{disabled:C||G.length===0,onClick:()=>void Y(),title:_(`restore`),type:`button`,children:(0,g.jsx)(ot,{height:16,width:16})}),(0,g.jsx)(_t,{disabled:C||K.length===0,onClick:()=>I(`delete`),title:_(`delete`),type:`button`,children:(0,g.jsx)(n,{size:16})}),(0,g.jsx)(_t,{disabled:C||yn.length===0,onClick:()=>I(`empty`),title:_(`empty`),type:`button`,children:(0,g.jsx)(i,{size:16})}),lt.available&&(0,g.jsx)(m,{onClick:e=>lt.open(e.clientX,e.clientY),title:_(`selection_menu`),type:`button`,children:(0,g.jsx)(oe,{size:16})})]}),Ve),Qt&&(0,g.jsxs)(Ft,{children:[(0,g.jsx)(ke,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,g.jsxs)(It,{children:[(0,g.jsxs)(Lt,{children:[(0,g.jsx)(`span`,{children:_(Qt===`purge`?`purging_orphaned_recycle_bin_records`:Qt===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),O&&(0,g.jsxs)(Rt,{children:[`${O.done} / ${O.total}`,Rn?` · ${O.filesDone??0} / ${O.filesTotal??0}`:``]}),O?.name&&(0,g.jsx)(zt,{children:O.name})]}),(0,g.jsx)(Bt,{children:(0,g.jsx)(Vt,{$indeterminate:Bn,$percent:zn})})]})]}),Kt&&(0,g.jsx)(Pt,{children:Kt}),Yt&&(0,g.jsx)(Ht,{children:Yt}),!Yt&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(Nt,{ref:vn,children:c===`grid`?(0,g.jsxs)(Ae,{onClick:e=>{e.target===e.currentTarget&&N(new Set)},children:[B.length>0&&(0,g.jsxs)(De,{children:[(0,g.jsx)(u,{$checked:J,$partial:!J&&M.size>0,"aria-label":_(J?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),J?N(new Set):q()},title:_(J?`select_none`:`select_all`),type:`button`,children:J?(0,g.jsx)(e,{size:10}):M.size>0?(0,g.jsx)(d,{}):null}),(0,g.jsx)(`span`,{children:_(J?`select_none`:`select_all`)})]}),!qt&&fn&&(0,g.jsx)(Ht,{children:o?.open&&o.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),hn.map(t=>{let n=t.items.map(e=>e.id),r=mn(n);return(0,g.jsxs)(ge,{children:[(0,g.jsxs)(ue,{children:[(0,g.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>pn(n),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,g.jsx)(e,{size:10}):r.partial?(0,g.jsx)(d,{}):null}),_(t.label),(0,g.jsx)(ye,{children:t.items.length}),(0,g.jsx)(ce,{})]}),(0,g.jsx)(be,{$size:l,children:t.items.map(Ln)})]},t.id)})]}):(0,g.jsxs)(vt,{children:[(0,g.jsxs)(yt,{$columns:dn,children:[(0,g.jsx)(u,{$checked:J,$partial:!J&&M.size>0,onClick:()=>J?N(new Set):q(),title:_(J?`select_none`:`select_all`),type:`button`,children:J?(0,g.jsx)(e,{size:10}):M.size>0&&(0,g.jsx)(d,{})}),(0,g.jsxs)(b,{onClick:()=>$(`name`),type:`button`,children:[_(`name`),v(P,`name`)]}),s.includes(`original`)&&(0,g.jsxs)(b,{onClick:()=>$(`original`),type:`button`,children:[_(`original_location`),v(P,`original`)]}),s.includes(`deleted`)&&(0,g.jsxs)(b,{onClick:()=>$(`deleted`),type:`button`,children:[_(`date_deleted`),v(P,`deleted`)]}),s.includes(`size`)&&(0,g.jsxs)(b,{onClick:()=>$(`size`),type:`button`,children:[_(`size`),v(P,`size`)]}),s.includes(`type`)&&(0,g.jsxs)(b,{onClick:()=>$(`type`),type:`button`,children:[_(`type`),v(P,`type`)]}),(0,g.jsx)(`span`,{})]}),(0,g.jsxs)(bt,{onScroll:e=>on(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&N(new Set)},ref:un,children:[!qt&&fn&&(0,g.jsx)(Ht,{children:o?.open&&o.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),Mn?(0,g.jsx)(xt,{onClick:e=>{e.target===e.currentTarget&&N(new Set)},style:{height:B.length*Q},children:(0,g.jsx)(St,{style:{transform:`translateY(${Pn*Q}px)`},children:Fn.map(In)})}):Fn.map(In)]})]})}),fe&&c===`list`&&H.length>0&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(me,{onDoubleClick:L.reset,onPointerDown:L.onPointerDown,onPointerMove:L.onPointerMove,onPointerUp:L.onPointerUp,title:_(`drag_to_resize_double_click_to_reset`)}),(0,g.jsxs)(he,{style:{height:L.height},children:[(0,g.jsxs)(de,{children:[_n.length>0&&(0,g.jsx)(u,{$checked:U.checked,$partial:U.partial,"aria-label":U.checked?_(`select_none`):_(`select_all`),onClick:e=>{e.stopPropagation(),pn(_n)},title:U.checked?_(`select_none`):_(`select_all`),type:`button`,children:U.checked?(0,g.jsx)(e,{size:10}):U.partial?(0,g.jsx)(d,{}):null}),_(`preview`),(0,g.jsx)(_e,{children:H.length})]}),(0,g.jsx)(Ae,{children:gn.map(t=>{let n=t.items.map(e=>e.id),r=mn(n);return(0,g.jsxs)(ge,{children:[(0,g.jsxs)(ue,{children:[(0,g.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>pn(n),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,g.jsx)(e,{size:10}):r.partial?(0,g.jsx)(d,{}):null}),_(t.label),(0,g.jsx)(ye,{children:t.items.length}),(0,g.jsx)(ce,{})]}),(0,g.jsx)(be,{$size:l,children:t.items.map(Ln)})]},t.id)})})]})]})]}),nn&&(0,g.jsx)(Xe,{items:On,onClose:()=>rn(null),x:nn.x,y:nn.y}),(0,g.jsx)(Qe,{confirmLabel:_(F===`empty`?`empty_the_bin`:F===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:F===`empty`?f(_,yn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):F===`purge`?_(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):f(_,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>I(null),onConfirm:()=>{F===`empty`?Sn():F===`purge`?wn():xn()},open:F!==null,title:_(F===`empty`?`empty_the_recycle_bin`:F===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){tn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return tt(`yafm.recycle.sort`,n),n})}}function ut(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return ft(e)}}function dt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?_.compare(String(e),String(t)):ct.compare(String(e),String(t))}function v(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function ft(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function pt({entry:e,size:t=18,near:n=!0}){let i=Ve(n?e.originalPath:null,e.isDirectory,t>32);return(0,g.jsx)(Et,{$size:t,children:i?(0,g.jsx)(`img`,{alt:``,height:t,src:i,width:t}):e.isDirectory?(0,g.jsx)(r,{size:t}):(0,g.jsx)(o,{size:t})})}function y(e){let[t,n]=(0,h.useState)(!1);return(0,h.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function mt({entry:e,gridSize:t,selected:n,deleting:r,onSelect:i,onShow:ee,onMenu:te}){let ne=re(),a=(0,h.useRef)(null),ie=y(a),[ae,o]=(0,h.useState)(!1),s=!e.isDirectory&&e.hasContent&&!r&&ie?e.contentPath||e.originalPath:null,oe=Re(s,192,e.deleted),c=oe!==null&&!ae;return(0,g.jsxs)(fe,{$busy:r,$current:!1,$dim:!1,$image:c,$selected:n,"data-search-block":`true`,onClick:e=>{r||i(e)},onContextMenu:te,onDoubleClick:ee,ref:a,title:e.originalPath||e.name,children:[(0,g.jsx)(Me,{children:c?(0,g.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:oe}):(0,g.jsx)(ve,{children:(0,g.jsx)(pt,{entry:e,near:ie,size:Se(t)})})}),(0,g.jsxs)(Tt,{children:[(0,g.jsx)(xe,{children:e.name}),r&&(0,g.jsxs)(se,{children:[(0,g.jsx)(ke,{duration:700,head:`var(--accent-primary)`,size:8,track:`rgba(var(--accent-rgb), 0.25)`,width:1}),` `,ne(`deleting`)]})]})]})}var ht=a.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,gt=a(m)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,_t=a(m)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,vt=a.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,yt=a.div`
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
`,b=a.button`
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
`,bt=a.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,xt=a.div`
    position: relative;
`,St=a.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Ct=a.div`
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
    opacity: ${({$orphan:e,$deleting:t})=>t?.55:e?.72:1};
    cursor: default;
    pointer-events: ${({$deleting:e})=>e?`none`:`auto`};
    user-select: none;
    box-sizing: border-box;

    &:hover {
        border-color: ${({$deleting:e})=>e?`transparent`:`var(--border-color)`};
        background: ${({$checked:e,$deleting:t})=>t?e?`rgba(var(--accent-rgb), 0.1)`:`transparent`:`var(--bg-card-hover)`};
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`,x=a.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wt=a(x)`
    display: flex;
    align-items: center;
    gap: 9px;
`,Tt=a(pe)`
    user-select: none;
`,Et=a.span`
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
`,Dt=a(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ot=a(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,kt=a(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,At=a(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,jt=a.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Mt=a.button`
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

    &:hover:not(:disabled) {
        background: ${({$danger:e})=>e?`rgba(248, 113, 113, 0.2)`:`rgba(148, 163, 184, 0.2)`};
        color: ${({$danger:e})=>e?`#fca5a5`:`var(--text-primary)`};
    }

    &:disabled {
        opacity: 0.3;
        cursor: default;
    }
`,Nt=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Pt=a.p`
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
`,Ft=a.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,It=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Lt=a.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Rt=a.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,zt=a.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bt=a.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Vt=a.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,Ht=a.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{lt as RecycleView};