import{$ as e,En as t,F as n,Gt as r,H as i,Kt as ee,_n as a,_t as te,at as ne,bn as o,gn as re,kn as s,nt as ie,tt as ae,vt as oe,wn as c}from"./buttons-Dfz650f-.js";import{A as se,G as ce,O as le,T as ue,U as l,g as de,rt as fe}from"./scrollbars-C8Mm-Bs4.js";import{A as pe,F as me,H as he,N as ge,R as _e,Tt as ve,d as ye,k as be,kt as xe,l as Se,t as Ce,u as we}from"./ConfirmDialog-DwLZAU7x.js";import{A as Te,i as u}from"./dialogs-C8cvds0C.js";import{a as Ee,c as De,i as Oe,l as ke,n as Ae,r as je,s as Me,t as Ne}from"./grouping-Bl9rekKp.js";import{C as Pe,E as Fe,T as Ie,_ as Le,a as Re,b as ze,d as Be,f as Ve,g as He,h as Ue,i as We,l as d,m as Ge,n as Ke,o as qe,p as Je,r as Ye,s as Xe,t as f,u as Ze,v as Qe,w as $e}from"./EntryTiles-CLbGie_w.js";import{i as et,n as tt,o as nt,t as rt}from"./SelectMenu-Cp3865hu.js";import{a as it,l as at,r as ot}from"./storage-Dw2S0k7E.js";import{t as st}from"./textSearch-DaiZ2QJJ.js";import{t as ct}from"./viewMode-Duz4pYZG.js";import{n as lt,r as ut}from"./main-DVWtc7CB.js";var dt=fe();t();var p=s(t(),1),m=a(),ft=e=>(0,m.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,m.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,m.jsx)(`path`,{d:`M4 4v6h6`})]}),pt=38,mt=32,ht=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),gt=new Intl.Collator(void 0,{sensitivity:`base`});function _t({onOpenLocation:t,find:a,columns:s,mode:ae,gridSize:c,iconSize:fe,showPreview:ve,imageStripHeight:xe,onImageStripHeight:Le,onSearchMatches:ze,selectMatchesToken:He,onShowDetails:Ue,onPreviewChange:Qe,platform:$e,toolbarSlot:et,onStatusChange:ht,showHidden:gt=!1,dotfilesHidden:_t=!1,showListCategories:St=!1,showGridCategories:g=!0}){let _=re(),Lt=Ee(`recycle`),v=$e===`windows`,[en,tn]=(0,p.useState)([]),[nn,y]=(0,p.useState)([]),[rn,b]=(0,p.useState)(!1),[an,x]=(0,p.useState)(null),[on,sn]=(0,p.useState)(!0),[S,C]=(0,p.useState)(!1),[cn,ln]=(0,p.useState)(null),[w,un]=(0,p.useState)(`current`),[dn,T]=(0,p.useState)(()=>new Set),[E,D]=(0,p.useState)(null),[fn,O]=(0,p.useState)(null),k=(0,p.useRef)(null),[A,j]=(0,p.useState)(()=>new Set),[pn,mn]=(0,p.useState)(null),[M,hn]=(0,p.useState)(()=>{let e=ot(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[gn,_n]=(0,p.useState)(null),[N,P]=(0,p.useState)(null),[vn,yn]=(0,p.useState)(0),[bn,xn]=(0,p.useState)(600),F=(0,p.useRef)(w);F.current=w;let Sn=(0,p.useRef)(0),I=Ie(xe,Le),Cn=(0,p.useRef)(null),wn=(0,p.useRef)(null),Tn=(0,p.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...s.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...s.includes(`deleted`)?[`150px`]:[],...s.includes(`size`)?[`90px`]:[],...s.includes(`type`)?[`80px`]:[],`58px`].join(` `),[s]),L=(0,p.useCallback)(async()=>{let e=w,t=++Sn.current;sn(!0),ln(null);try{let n=await be(e);t===Sn.current&&F.current===e&&tn(n)}catch(n){t===Sn.current&&F.current===e&&ln(ue(n))}finally{t===Sn.current&&F.current===e&&sn(!1)}},[w]),R=(0,p.useCallback)(async()=>{let e=w;try{let t=await be(e);F.current===e&&tn(t)}catch{}},[w]);(0,p.useEffect)(()=>{L()},[L]),(0,p.useEffect)(()=>{if(!o.available)return;let e=o.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,p.useEffect)(()=>de(`fs.recycle.progress`,e=>{(k.current===`empty`||k.current===`delete`)&&D({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,p.useEffect)(()=>{if(!o.available)return;let e=!0,t;return me().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||R()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,p.useEffect)(()=>{let e=wn.current;if(!e)return;let t=()=>xn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,p.useEffect)(()=>{j(new Set),y([]),b(!1),x(null)},[w]),(0,p.useEffect)(()=>{j(e=>{let t=new Set(en.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[en]);let z=(0,p.useMemo)(()=>{let e=new Set(en.map(e=>e.id)),t=[...en,...nn.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,vt(e,M.column));return t.sort((e,t)=>{let r=yt(n.get(e),n.get(t),M.column);return M.descending?-r:r})},[en,nn,M]),B=(0,p.useMemo)(()=>gt?z:z.filter(e=>!e.isHidden&&!(_t&&e.name.startsWith(`.`))),[z,_t,gt]),En=ct(ae,B);(0,p.useEffect)(()=>{j(e=>{let t=new Set(B.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[B]);let V=(0,p.useMemo)(()=>!a?.open||a.query.trim().length===0?B:B.filter(e=>at(e.name,a)||at(e.originalPath,a)),[B,a?.open,a?.query,a?.matchCase,a?.regex]),Dn=a?.open&&a.query.trim().length>0?V.length===0:B.length===0,H=(0,p.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),On=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},kn=(0,p.useMemo)(()=>B.some(e=>!e.isDirectory&&e.hasContent&&ke(e.name)),[B]),U=Fe(ve&&En===`list`&&kn),W=(0,p.useMemo)(()=>ve||U.mounted?B.filter(e=>!e.isDirectory&&e.hasContent&&ke(e.name)):[],[B,ve,U.mounted]),An=(0,p.useMemo)(()=>je(B,Ne,e=>e),[B]),jn=(0,p.useMemo)(()=>je(W,Ae,e=>e),[W]),Mn=(0,p.useMemo)(()=>W.map(e=>e.id),[W]),G=On(Mn),Nn=(0,p.useRef)(null);st(Nn,a??null,`[data-search-block]`,ze??(()=>void 0),[B,En,St]),(0,p.useEffect)(()=>{j(new Set)},[a?.open,a?.query,a?.matchCase,a?.regex]),(0,p.useEffect)(()=>{He&&j(new Set(V.map(e=>e.id)))},[He]);let K=(0,p.useMemo)(()=>B.filter(e=>A.has(e.id)),[B,A]),Pn=(0,p.useMemo)(()=>w===`orphans`?[]:z.filter(e=>!e.isOrphan&&(w===`all`||e.removable)),[z,w]),q=K.filter(e=>w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)),J=K.filter(e=>w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable)),Fn=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&pn){let t=B.findIndex(e=>e.id===pn),i=B.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(B[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),mn(e.id)},In=(0,p.useCallback)(()=>j(new Set(V.map(e=>e.id))),[V]),Y=V.length>0&&V.every(e=>A.has(e.id)),Ln=(0,p.useCallback)(async e=>{if(e.length!==0){C(!0),x(null);try{let t=z.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await _e(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>ce(t,e)));r.length>0&&x(_(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await u(l(_,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),j(new Set),n.ok?y(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&w!==`current`&&(y([]),b(!1)),await L()}finally{C(!1)}}},[z,L,_,w]),Rn=(0,p.useCallback)(async()=>{await Ln(q.map(e=>e.id))},[q,Ln]),zn=(0,p.useCallback)(async()=>{let e=J.map(e=>e.id);if(P(null),e.length!==0){k.current=`delete`,O(`delete`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await Se(e);!t.ok&&!t.cancelled&&await u(l(_,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),t.ok?y(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&w!==`current`&&(y([]),b(!1)),await L()}catch(e){await u(ue(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},[J,L,_,w]),Bn=async()=>{P(null);let e=Pn.map(e=>e.id);if(e.length!==0){k.current=`empty`,O(`empty`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{if(w===`all`){let e=await we();e.cancelled?x(_(`elevation_was_declined_nothing_was_removed`)):e.failed?x(_(`the_elevated_helper_could_not_produce_a_report_try_again`)):e.ok?(y([]),b(!1),x(null)):(y(e.remaining),b(e.remaining.length>0),x(e.remaining.length>0?`${_(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:_(`some_items_could_not_be_deleted`)))}else{let e=await ye(!1,!1),t=e.remaining??[];!e.ok&&e.failed&&await u(l(_,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?x(`${_(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&x(null)}j(new Set),await L()}catch(e){await u(ue(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},Vn=async()=>{if(!v||w===`current`)return;let e=w;C(!0),x(null);try{let t=await pe(e===`all`?`all`:`orphans`);if(F.current!==e)return;if(t.cancelled){x(_(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){x(_(`the_elevated_helper_could_not_produce_a_report_try_again`));return}y(t.entries),b(!0)}finally{C(!1)}},Hn=async()=>{if(P(null),!v)return;let e=z.filter(e=>e.isOrphan).map(e=>e.id);k.current=`purge`,O(`purge`),T(new Set(e)),D(null),C(!0);try{let e=await ge();e.cancelled?x(_(`elevation_was_declined_nothing_was_removed`)):e.failed?x(_(`the_elevated_helper_could_not_produce_a_report_try_again`)):e.ok?(y([]),b(!1),x(null)):(y(e.remaining),b(e.remaining.length>0),x(e.remaining.length>0?`${_(`some_items_could_not_be_deleted`)}
${e.remaining.map(e=>e.id||e.originalPath).join(`
`)}`:_(`some_items_could_not_be_deleted`))),j(new Set),await L()}catch(e){x(ue(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}},Un=e=>{let n=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));t(n>0?e.originalPath.slice(0,n):e.originalPath)},Wn=e=>{De(e.originalPath)},Gn=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),_n({x:e.clientX,y:e.clientY})};(0,p.useEffect)(()=>(Oe(`recycle`,A.size>0?(e,t)=>_n({x:e,y:t}):null),()=>Oe(`recycle`,null)),[A]),(0,p.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),In()):e.key===`delete`?(e.preventDefault(),J.length>0&&P(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),Rn()):e.key===`Escape`&&(j(new Set),_n(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,Rn,In]);let Kn=[...w===`orphans`?[]:[{label:_(`restore`),icon:(0,m.jsx)(ft,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void Rn()}],{label:_(`delete_permanently`),icon:(0,m.jsx)(r,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>P(`delete`)},{label:_(`properties`),icon:(0,m.jsx)(ne,{size:14}),disabled:K.length!==1||!v&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(v?he(e.id):Te([e.contentPath]))}},{label:_(`open_original_location`),icon:(0,m.jsx)(ie,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Un(e)}},{label:_(`copy_original_path`),icon:(0,m.jsx)(i,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Wn(e)}},{label:_(`select_all`),separatorBefore:!0,onSelect:In}],X=K.length>0?K[0]:null,qn=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:_(`type`),value:_(bt(X))},{label:_(`original_location`),value:X.originalPath||`—`},{label:_(`date_deleted`),value:se(X.deleted),time:X.deleted},{label:_(`size`),value:X.isDirectory?`—`:le(X.size)},...X.ownerName||X.owner?[{label:_(`owner`),value:X.ownerName??X.owner??``}]:[],{label:_(`status`),value:X.isOrphan?_(X.hasContent?`record_missing`:`metadata_only`):X.hasContent?_(`restorable`):_(`other_profile`)}]}:null,Jn=K.length>1?l(_,K.length,`k_1_item_selected`,`count_items_selected`):void 0,Yn=(0,p.useRef)(``);(0,p.useEffect)(()=>{let e=`${qn?.path??``}|${qn?.modified??0}|${Jn??``}`;Yn.current!==e&&(Yn.current=e,Qe?.(qn,Jn))},[qn,Jn,Qe]);let Xn=on?_(`reading`):l(_,B.length,`k_1_item`,`count_items`)+(A.size>0?` · ${_(`count_selected`,{count:A.size})}`:``);(0,p.useEffect)(()=>{ht?.(Xn)},[Xn,ht]);let Z=Math.max(pt,fe+20),Zn=!(a?.open&&a.query.trim().length>0)&&B.length>80,Qn=En===`list`&&St,Q=(0,p.useMemo)(()=>{if(!Qn)return B.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of An){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[Qn,An,B]),$n=(0,p.useMemo)(()=>{if(!Qn)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?mt:Z);return e},[Qn,Q,Z]),er=Math.max(1,Math.ceil(Math.max(bn,Z*8)/Z)),tr,nr,rr;if(Qn&&$n){rr=$n[Q.length];let e=0,t=Q.length;if(Zn){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);$n[e+1]<=vn?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&$n[t]<vn+bn+Z*4;)t++}tr=Q.slice(e,t),nr=$n[e]}else{let e=Zn?Math.min(Math.max(0,Math.floor(vn/Z)-4),Math.max(0,B.length-er)):0,t=Zn?B.slice(e,Math.min(B.length,e+er+8)):B;rr=B.length*Z,tr=t.map(e=>({kind:`row`,entry:e})),nr=e*Z}let ir=E?.id??null,ar=e=>{let t=dn.has(e.id),i=t&&ir===e.id;return(0,m.jsxs)(Pt,{$active:i,$busy:t,$checked:A.has(e.id),$columns:Tn,$height:Z,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>Fn(e,t),onContextMenu:t=>Gn(t,e),onDoubleClick:()=>{j(new Set([e.id])),mn(e.id),Ue?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,m.jsx)(Ze,{$checked:A.has(e.id),onClick:t=>{t.stopPropagation(),H([e.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(e.id)?_(`deselect`):_(`select`),type:`button`,children:A.has(e.id)&&(0,m.jsx)(n,{size:10})}),(0,m.jsxs)(It,{children:[(0,m.jsx)(xt,{entry:e,size:fe}),(0,m.jsx)(`span`,{children:e.name}),t&&(0,m.jsx)(Ct,{active:i}),e.isOrphan&&(0,m.jsx)(tt,{tone:`amber`,children:_(e.hasContent?`record_missing`:`metadata_only`)}),w===`all`&&(e.ownerName||e.owner)&&(0,m.jsx)(tt,{title:e.owner??void 0,children:e.ownerName??e.owner}),w!==`all`&&e.owner&&(0,m.jsx)(tt,{title:e.owner,children:e.ownerName??_(`other_profile`)})]}),s.includes(`original`)&&(0,m.jsx)(Rt,{children:e.originalPath||`—`}),s.includes(`deleted`)&&(0,m.jsx)(zt,{children:se(e.deleted)}),s.includes(`size`)&&(0,m.jsx)(Bt,{children:e.isDirectory?`—`:le(e.size)}),s.includes(`type`)&&(0,m.jsx)(Vt,{children:_(bt(e))}),(0,m.jsxs)(Ht,{children:[w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)&&(0,m.jsx)(Ut,{onClick:t=>{t.stopPropagation(),Ln([e.id])},title:_(`restore_to_its_original_folder`),type:`button`,children:(0,m.jsx)(ft,{})}),(w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable))&&(0,m.jsx)(Ut,{$danger:!0,onClick:t=>{t.stopPropagation(),j(new Set([e.id])),P(`delete`)},title:e.isOrphan&&!e.hasContent?_(`remove_the_leftover_record`):_(`delete_permanently`),type:`button`,children:(0,m.jsx)(r,{size:13})})]})]},e.id)},or=e=>{let t=e.items.map(e=>e.id),r=On(t);return(0,m.jsxs)(Ft,{children:[(0,m.jsx)(d,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>H(t),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,m.jsx)(n,{size:10}):r.partial?(0,m.jsx)(f,{}):null}),_(e.label),(0,m.jsx)(Ye,{children:e.items.length}),(0,m.jsx)(Re,{})]},`group:${e.id}`)},sr=e=>{let t=dn.has(e.id);return(0,m.jsx)(wt,{active:t&&ir===e.id,deleting:t,entry:e,gridSize:c,onMenu:t=>Gn(t,e),onSelect:t=>Fn(e,t),onShow:()=>{j(new Set([e.id])),mn(e.id),Ue?.()},selected:A.has(e.id)},e.id)},cr=!!(E&&E.filesTotal&&E.filesTotal>0),lr=cr?Math.min(100,(E?.filesDone??0)/(E?.filesTotal??1)*100):E&&E.total>0?Math.min(100,E.done/E.total*100):0,ur=fn===`purge`||!E||!cr&&E.total===0;return(0,m.jsxs)(Tt,{ref:Cn,onContextMenu:e=>Gn(e),children:[et&&(0,dt.createPortal)((0,m.jsxs)(m.Fragment,{children:[Lt.available&&(0,m.jsx)(lt,{onClick:e=>Lt.open(e.clientX,e.clientY),title:_(`selection_menu`),type:`button`,children:(0,m.jsx)(oe,{size:16})}),(0,m.jsx)(ut,{}),(0,m.jsx)(Et,{children:(0,m.jsx)(rt,{icon:(0,m.jsx)(e,{size:16}),onChange:e=>un(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:_(`recycle_view_current`)},{value:`all`,label:_(`recycle_view_all`)},{value:`orphans`,label:_(`recycle_view_orphans`)}],tooltip:_(w===`current`?`recycle_view_current`:w===`all`?`recycle_view_all`:`recycle_view_orphans`),value:w})}),v&&w!==`current`&&(0,m.jsx)(lt,{disabled:S||rn,onClick:()=>void Vn(),title:_(rn?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,m.jsx)(te,{size:16})}),w!==`orphans`&&(0,m.jsx)(lt,{disabled:S||q.length===0,onClick:()=>void Rn(),title:_(`restore`),type:`button`,children:(0,m.jsx)(ft,{height:16,width:16})}),(0,m.jsx)(Dt,{disabled:S||J.length===0,onClick:()=>P(`delete`),title:_(`delete`),type:`button`,children:(0,m.jsx)(r,{size:16})}),w===`orphans`?v&&(0,m.jsx)(Dt,{disabled:S,onClick:()=>P(`purge`),title:_(`delete_every_orphan`),type:`button`,children:(0,m.jsx)(ee,{size:16})}):(0,m.jsx)(Dt,{disabled:S||w!==`all`&&Pn.length===0,onClick:()=>P(`empty`),title:_(w===`all`?`empty_all_recycle_bins`:`empty`),type:`button`,children:(0,m.jsx)(ee,{size:16})})]}),et),fn&&(0,m.jsxs)(Kt,{children:[(0,m.jsx)(nt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,m.jsxs)(qt,{children:[(0,m.jsxs)(Jt,{children:[(0,m.jsx)(`span`,{children:_(fn===`purge`?`purging_orphaned_recycle_bin_records`:fn===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),E&&(0,m.jsxs)(Yt,{children:[`${E.done} / ${E.total}`,cr?` · ${E.filesDone??0} / ${E.filesTotal??0}`:``]}),E?.name&&(0,m.jsx)(Xt,{children:E.name})]}),(0,m.jsx)(Zt,{children:(0,m.jsx)(Qt,{$indeterminate:ur,$percent:lr})})]})]}),an&&(0,m.jsx)(Gt,{children:an}),cn&&(0,m.jsx)($t,{children:cn}),!cn&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Wt,{ref:Nn,children:En===`grid`?(0,m.jsxs)(Ke,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[B.length>0&&(0,m.jsxs)(Xe,{children:[(0,m.jsx)(d,{$checked:Y,$partial:!Y&&A.size>0,"aria-label":_(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?j(new Set):In()},title:_(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,m.jsx)(n,{size:10}):A.size>0?(0,m.jsx)(f,{}):null}),(0,m.jsx)(`span`,{children:_(Y?`select_none`:`select_all`)})]}),!on&&Dn&&(0,m.jsx)($t,{children:a?.open&&a.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),g?An.map(e=>{let t=e.items.map(e=>e.id),r=On(t);return(0,m.jsxs)(qe,{children:[(0,m.jsxs)(We,{children:[(0,m.jsx)(d,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>H(t),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,m.jsx)(n,{size:10}):r.partial?(0,m.jsx)(f,{}):null}),_(e.label),(0,m.jsx)(Ye,{children:e.items.length}),(0,m.jsx)(Re,{})]}),(0,m.jsx)(Pe,{$size:c,children:e.items.map(sr)})]},e.id)}):B.length>0&&(0,m.jsx)(Pe,{$size:c,children:B.map(sr)})]}):(0,m.jsxs)(Ot,{children:[(0,m.jsxs)(kt,{$columns:Tn,children:[(0,m.jsx)(d,{$checked:Y,$partial:!Y&&A.size>0,onClick:()=>Y?j(new Set):In(),title:_(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,m.jsx)(n,{size:10}):A.size>0&&(0,m.jsx)(f,{})}),(0,m.jsxs)(At,{onClick:()=>$(`name`),type:`button`,children:[_(`name`),h(M,`name`)]}),s.includes(`original`)&&(0,m.jsxs)(At,{onClick:()=>$(`original`),type:`button`,children:[_(`original_location`),h(M,`original`)]}),s.includes(`deleted`)&&(0,m.jsxs)(At,{onClick:()=>$(`deleted`),type:`button`,children:[_(`date_deleted`),h(M,`deleted`)]}),s.includes(`size`)&&(0,m.jsxs)(At,{onClick:()=>$(`size`),type:`button`,children:[_(`size`),h(M,`size`)]}),s.includes(`type`)&&(0,m.jsxs)(At,{onClick:()=>$(`type`),type:`button`,children:[_(`type`),h(M,`type`)]}),(0,m.jsx)(`span`,{})]}),(0,m.jsxs)(jt,{onScroll:e=>yn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:wn,children:[!on&&Dn&&(0,m.jsx)($t,{children:a?.open&&a.query.trim().length>0?_(`no_matching_items`):_(`the_recycle_bin_is_empty`)}),Zn?(0,m.jsx)(Mt,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:rr},children:(0,m.jsx)(Nt,{style:{transform:`translateY(${nr}px)`},children:tr.map(e=>e.kind===`header`?or(e.group):ar(e.entry))})}):tr.map(e=>e.kind===`header`?or(e.group):ar(e.entry))]})]})}),U.mounted&&W.length>0&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(Be,{$open:U.expanded,onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:_(`drag_to_resize_double_click_to_reset`)}),(0,m.jsxs)(Ve,{$dragging:I.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":I.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?I.height:0},children:[(0,m.jsxs)(Ge,{children:[Mn.length>0&&(0,m.jsx)(d,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?_(`select_none`):_(`select_all`),onClick:e=>{e.stopPropagation(),H(Mn)},title:G.checked?_(`select_none`):_(`select_all`),type:`button`,children:G.checked?(0,m.jsx)(n,{size:10}):G.partial?(0,m.jsx)(f,{}):null}),_(`preview`),(0,m.jsx)(Je,{children:W.length})]}),(0,m.jsx)(Ke,{children:jn.map(e=>{let t=e.items.map(e=>e.id),r=On(t);return(0,m.jsxs)(qe,{children:[(0,m.jsxs)(We,{children:[(0,m.jsx)(d,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?_(`select_none`):_(`select_all`),onClick:()=>H(t),title:r.checked?_(`select_none`):_(`select_all`),type:`button`,children:r.checked?(0,m.jsx)(n,{size:10}):r.partial?(0,m.jsx)(f,{}):null}),_(e.label),(0,m.jsx)(Ye,{children:e.items.length}),(0,m.jsx)(Re,{})]}),(0,m.jsx)(Pe,{$size:c,children:e.items.map(sr)})]},e.id)})})]})]})]}),gn&&(0,m.jsx)(Me,{items:Kn,onClose:()=>_n(null),x:gn.x,y:gn.y}),(0,m.jsx)(Ce,{confirmLabel:_(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?w===`all`?_(`permanently_delete_every_recycle_bin_item_from_all_accounts_this_cannot_be_undone`):l(_,Pn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?_(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):l(_,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?Bn():N===`purge`?Hn():zn()},open:N!==null,title:_(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){hn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return it(`yafm.recycle.sort`,n),n})}}function vt(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return bt(e)}}function yt(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?gt.compare(String(e),String(t)):ht.compare(String(e),String(t))}function h(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function bt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function xt({entry:e,size:t=18,near:n=!0}){let r=ve(n?e.originalPath:null,e.isDirectory,t>32);return(0,m.jsx)(Lt,{$size:t,children:r?(0,m.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,m.jsx)(ie,{size:t}):(0,m.jsx)(ae,{size:t})})}function St(e){let[t,n]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function Ct({active:e}){let t=re();return(0,m.jsxs)(et,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,m.jsx)(nt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function wt({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:a,onMenu:te}){let ne=(0,p.useRef)(null),o=St(ne),[re,s]=(0,p.useState)(!1),ie=!e.isDirectory&&e.hasContent&&o?e.contentPath||e.originalPath:null,ae=xe(ie,192,e.deleted),oe=ae!==null&&!re;return(0,m.jsxs)(Ue,{$busy:r&&!i,$current:i,$dim:!1,$image:oe,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:te,onDoubleClick:a,ref:ne,title:e.originalPath||e.name,children:[(0,m.jsx)(Qe,{children:oe?(0,m.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>s(!0),src:ae}):(0,m.jsx)(Le,{children:(0,m.jsx)(xt,{entry:e,near:o,size:$e(t)})})}),(0,m.jsxs)(_,{children:[(0,m.jsx)(ze,{children:e.name}),r&&(0,m.jsx)(Ct,{active:i})]})]})}var Tt=c.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Et=c.div`
    display: flex;
    align-items: center;
    height: 100%;
`,Dt=c(lt)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Ot=c.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,kt=c.div`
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
`,At=c.button`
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
`,jt=c.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Mt=c.div`
    position: relative;
`,Nt=c.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Pt=c.div`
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
`,Ft=c(We)`
    flex: 0 0 ${mt}px;
    height: ${mt}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,g=c.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,It=c(g)`
    display: flex;
    align-items: center;
    gap: 9px;
`,_=c(He)`
    user-select: none;
`,Lt=c.span`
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
`,Rt=c(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,zt=c(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Bt=c(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Vt=c(g)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ht=c.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Ut=c.button`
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
`,Wt=c.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Gt=c.p`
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
`,Kt=c.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,qt=c.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Jt=c.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,Yt=c.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Xt=c.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zt=c.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,Qt=c.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,$t=c.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{_t as RecycleView};