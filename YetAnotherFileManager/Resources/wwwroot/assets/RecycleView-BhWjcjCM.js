import{$ as e,En as t,F as n,Gt as r,H as i,Kt as ee,_n as a,_t as te,at as ne,bn as re,gn as ie,kn as o,nt as ae,tt as oe,vt as se,wn as s}from"./buttons-Dfz650f-.js";import{A as ce,G as le,O as ue,T as de,U as c,g as fe,rt as pe}from"./scrollbars-C8Mm-Bs4.js";import{L as me,M as he,O as ge,Ot as _e,P as ve,V as ye,k as be,l as xe,t as Se,u as Ce,wt as we}from"./ConfirmDialog-Btn60Pnf.js";import{A as Te,i as l}from"./dialogs-Br6CQXax.js";import{a as Ee,c as De,i as Oe,l as ke,n as Ae,r as je,s as Me,t as Ne}from"./grouping-Bl9rekKp.js";import{C as Pe,E as Fe,T as Ie,_ as Le,a as Re,b as ze,d as Be,f as Ve,g as He,h as Ue,i as We,l as u,m as Ge,n as Ke,o as qe,p as Je,r as Ye,s as Xe,t as d,u as Ze,v as Qe,w as $e}from"./EntryTiles-CdoWb2uu.js";import{i as et,n as tt,o as nt,t as rt}from"./SelectMenu-Cp3865hu.js";import{a as it,l as at,r as ot}from"./storage-Dw2S0k7E.js";import{t as st}from"./textSearch-DaiZ2QJJ.js";import{n as ct,t as lt}from"./GridSortControls-C6003MPW.js";import{a as ut,i as dt,n as ft,r as pt}from"./main-42ywQiMa.js";var mt=pe();t();var f=o(t(),1),p=a(),ht=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),gt=[{id:`name`,label:`name`},{id:`original`,label:`original_location`},{id:`deleted`,label:`date_deleted`},{id:`size`,label:`size`},{id:`type`,label:`type`}],_t=38,vt=32,yt=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),bt=new Intl.Collator(void 0,{sensitivity:`base`});function xt({onOpenLocation:t,find:a,columns:o,mode:oe,gridSize:s,iconSize:pe,showPreview:_e,imageStripHeight:we,onImageStripHeight:Le,onSearchMatches:ze,selectMatchesToken:He,onShowDetails:Ue,onPreviewChange:Qe,platform:$e,toolbarSlot:et,onStatusChange:yt,showHidden:bt=!1,dotfilesHidden:xt=!1,showListCategories:Et=!1,showGridCategories:h=!0}){let g=ie(),Vt=Ee(`recycle`),_=$e===`windows`,[v,an]=(0,f.useState)([]),[on,y]=(0,f.useState)([]),[sn,b]=(0,f.useState)(!1),[cn,x]=(0,f.useState)(null),[ln,un]=(0,f.useState)(!0),[S,C]=(0,f.useState)(!1),[dn,fn]=(0,f.useState)(null),[w,pn]=(0,f.useState)(`current`),[mn,T]=(0,f.useState)(()=>new Set),[E,D]=(0,f.useState)(null),[hn,O]=(0,f.useState)(null),k=(0,f.useRef)(null),[A,j]=(0,f.useState)(()=>new Set),[gn,_n]=(0,f.useState)(null),[M,vn]=(0,f.useState)(()=>{let e=ot(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[yn,bn]=(0,f.useState)(null),[N,P]=(0,f.useState)(null),[xn,Sn]=(0,f.useState)(0),[Cn,wn]=(0,f.useState)(600),F=(0,f.useRef)(w);F.current=w;let Tn=(0,f.useRef)(0),I=Ie(we,Le),En=(0,f.useRef)(null),Dn=(0,f.useRef)(null),On=(0,f.useMemo)(()=>[`24px`,`minmax(0, 1.2fr)`,...o.includes(`original`)?[`minmax(0, 1.6fr)`]:[],...o.includes(`deleted`)?[`150px`]:[],...o.includes(`size`)?[`90px`]:[],...o.includes(`type`)?[`80px`]:[],`58px`].join(` `),[o]),L=(0,f.useCallback)(async()=>{let e=w,t=++Tn.current;un(!0),fn(null);try{let n=await ge(e);t===Tn.current&&F.current===e&&an(n)}catch(n){t===Tn.current&&F.current===e&&fn(de(n))}finally{t===Tn.current&&F.current===e&&un(!1)}},[w]),R=(0,f.useCallback)(async()=>{let e=w;try{let t=await ge(e);F.current===e&&an(t)}catch{}},[w]);(0,f.useEffect)(()=>{L()},[L]),(0,f.useEffect)(()=>{if(!re.available)return;let e=re.on(e=>{e.type===`recycle.changed`&&R()}),t=()=>void R();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[R]),(0,f.useEffect)(()=>fe(`fs.recycle.progress`,e=>{k.current!==null&&D({done:e.done??0,total:e.total??0,id:e.id??null,name:e.name??null,filesDone:e.filesDone??0,filesTotal:e.filesTotal??0})}),[]),(0,f.useEffect)(()=>{if(!re.available)return;let e=!0,t;return ve().then(n=>{e&&!n&&(t=window.setInterval(()=>{document.hidden||R()},3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[R]),(0,f.useEffect)(()=>{let e=Dn.current;if(!e)return;let t=()=>wn(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{j(new Set),y([]),b(!1),x(null)},[w]),(0,f.useEffect)(()=>{j(e=>{let t=new Set(v.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[v]);let z=(0,f.useMemo)(()=>{let e=new Set(v.map(e=>e.id)),t=[...v,...on.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))],n=new Map;for(let e of t)n.set(e,St(e,M.column));return t.sort((e,t)=>{let r=Ct(n.get(e),n.get(t),M.column);return M.descending?-r:r})},[v,on,M]),B=(0,f.useMemo)(()=>bt?z:z.filter(e=>!e.isHidden&&!(xt&&e.name.startsWith(`.`))),[z,xt,bt]),kn=ct(oe,B);(0,f.useEffect)(()=>{j(e=>{let t=new Set(B.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[B]);let V=(0,f.useMemo)(()=>!a?.open||a.query.trim().length===0?B:B.filter(e=>at(e.name,a)||at(e.originalPath,a)),[B,a?.open,a?.query,a?.matchCase,a?.regex]),An=a?.open&&a.query.trim().length>0?V.length===0:B.length===0,H=(0,f.useCallback)(e=>{j(t=>{let n=new Set(t),r=e.length>0&&e.every(e=>t.has(e));for(let t of e)r?n.delete(t):n.add(t);return n})},[]),jn=e=>{let t=e.reduce((e,t)=>e+ +!!A.has(t),0);return{checked:e.length>0&&t===e.length,partial:t>0&&t<e.length}},Mn=(0,f.useMemo)(()=>B.some(e=>!e.isDirectory&&e.hasContent&&ke(e.name)),[B]),U=Fe(_e&&kn===`list`&&Mn),W=(0,f.useMemo)(()=>_e||U.mounted?B.filter(e=>!e.isDirectory&&e.hasContent&&ke(e.name)):[],[B,_e,U.mounted]),Nn=(0,f.useMemo)(()=>je(B,Ne,e=>e),[B]),Pn=(0,f.useMemo)(()=>je(W,Ae,e=>e),[W]),Fn=(0,f.useMemo)(()=>W.map(e=>e.id),[W]),G=jn(Fn),In=(0,f.useRef)(null);st(In,a??null,`[data-search-block]`,ze??(()=>void 0),[B,kn,Et]),(0,f.useEffect)(()=>{j(new Set)},[a?.open,a?.query,a?.matchCase,a?.regex]),(0,f.useEffect)(()=>{He&&j(new Set(V.map(e=>e.id)))},[He]);let K=(0,f.useMemo)(()=>B.filter(e=>A.has(e.id)),[B,A]),Ln=(0,f.useMemo)(()=>ut(w,B,z),[z,B,w]),Rn=(0,f.useMemo)(()=>dt(w===`orphans`?B:[]),[B,w]),q=K.filter(e=>w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)),J=K.filter(e=>w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable)),zn=(e,t)=>{let n=t.ctrlKey||t.metaKey;j(r=>{if(t.shiftKey&&gn){let t=B.findIndex(e=>e.id===gn),i=B.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(B[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),_n(e.id)},Bn=(0,f.useCallback)(()=>j(new Set(V.map(e=>e.id))),[V]),Y=V.length>0&&V.every(e=>A.has(e.id)),Vn=(0,f.useCallback)(async e=>{if(e.length!==0){C(!0),x(null);try{let t=z.filter(t=>e.includes(t.id)).map(e=>e.originalPath),n=await me(e),r=(n.restoredTo??[]).filter(e=>!t.some(t=>le(t,e)));r.length>0&&x(g(`restored_to_a_different_location`,{paths:r.join(`
`)})),!n.ok&&!n.cancelled&&await l(c(g,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:n.done,total:e.length})),j(new Set),n.ok?y(t=>t.filter(t=>!e.includes(t.id))):!n.cancelled&&w!==`current`&&(y([]),b(!1)),await L()}finally{C(!1)}}},[z,L,g,w]),Hn=(0,f.useCallback)(async()=>{await Vn(q.map(e=>e.id))},[q,Vn]),Un=(0,f.useCallback)(async()=>{let e=J.map(e=>e.id);if(P(null),e.length!==0){k.current=`delete`,O(`delete`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await xe(e);!t.ok&&!t.cancelled&&await l(c(g,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),j(new Set),t.ok?y(t=>t.filter(t=>!e.includes(t.id))):!t.cancelled&&w!==`current`&&(y([]),b(!1)),await L()}catch(e){await l(de(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},[J,L,g,w]),Wn=async()=>{P(null);let e=Ln.map(e=>e.id);if(e.length!==0){k.current=`empty`,O(`empty`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{if(w===`all`){let t=await Ce(!1,e),n=t.remaining??[];if(t.cancelled)x(g(`cancelled`));else if(t.ok)y([]),b(!1),x(null);else{let e=new Set(n.map(e=>e.id));y(t=>t.filter(t=>e.has(t.id))),b(t=>t&&on.some(t=>e.has(t.id))),x(n.length>0?`${g(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:g(`some_items_could_not_be_deleted`))}}else{let e=await Ce(),t=e.remaining??[];!e.ok&&e.failed&&await l(c(g,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),t.length>0?x(`${g(`some_items_could_not_be_deleted`)}
${t.map(e=>e.originalPath||e.id).join(`
`)}`):e.ok&&x(null)}j(new Set),await L()}catch(e){await l(de(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},Gn=async()=>{if(!_||w===`current`)return;let e=w;C(!0),x(null);try{let t=await be(e===`all`?`all`:`orphans`);if(F.current!==e)return;if(t.cancelled){x(g(`elevation_was_declined_protected_items_were_not_read`));return}if(t.failed){x(g(`the_elevated_helper_could_not_produce_a_report_try_again`));return}y(t.entries),b(!0)}finally{C(!1)}},Kn=async()=>{if(P(null),!_)return;let e=Rn.map(e=>e.id);if(e.length!==0){k.current=`purge`,O(`purge`),T(new Set(e)),D({done:0,total:e.length,id:null,name:null,filesDone:0,filesTotal:0}),C(!0);try{let t=await he(e),n=t.remaining??[];if(t.cancelled)x(g(`cancelled`));else if(t.ok)y([]),b(!1),x(null);else{let e=new Set(n.map(e=>e.id));y(t=>t.filter(t=>e.has(t.id))),b(t=>t&&on.some(t=>e.has(t.id))),x(n.length>0?`${g(`some_items_could_not_be_deleted`)}
${n.map(e=>e.originalPath||e.id).join(`
`)}`:g(`some_items_could_not_be_deleted`))}j(new Set),await L()}catch(e){x(de(e))}finally{k.current=null,T(new Set),D(null),O(null),C(!1)}}},qn=e=>{let n=Math.max(e.originalPath.lastIndexOf(`\\`),e.originalPath.lastIndexOf(`/`));t(n>0?e.originalPath.slice(0,n):e.originalPath)},Jn=e=>{De(e.originalPath)},Yn=(e,t)=>{e.preventDefault(),t&&!A.has(t.id)&&j(new Set([t.id])),bn({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(Oe(`recycle`,A.size>0?(e,t)=>bn({x:e,y:t}):null),()=>Oe(`recycle`,null)),[A]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),Bn()):e.key===`delete`?(e.preventDefault(),J.length>0&&P(`delete`)):e.key===`Enter`&&q.length>0?(e.preventDefault(),Hn()):e.key===`Escape`&&(j(new Set),bn(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[J.length,q.length,Hn,Bn]);let Xn=[...w===`orphans`?[]:[{label:g(`restore`),icon:(0,p.jsx)(ht,{width:14,height:14}),disabled:q.length===0,onSelect:()=>void Hn()}],{label:g(`delete_permanently`),icon:(0,p.jsx)(r,{size:14}),danger:!0,disabled:J.length===0,onSelect:()=>P(`delete`)},{label:g(`properties`),icon:(0,p.jsx)(ne,{size:14}),disabled:K.length!==1||!_&&!K[0]?.hasContent,separatorBefore:!0,onSelect:()=>{let[e]=K;e&&(_?ye(e.id):Te([e.contentPath]))}},{label:g(`open_original_location`),icon:(0,p.jsx)(ae,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&qn(e)}},{label:g(`copy_original_path`),icon:(0,p.jsx)(i,{size:14}),disabled:K.length!==1,onSelect:()=>{let[e]=K;e&&Jn(e)}},{label:g(`select_all`),separatorBefore:!0,onSelect:Bn}],X=K.length>0?K[0]:null,Zn=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:g(`type`),value:g(wt(X))},{label:g(`original_location`),value:X.originalPath||`—`},{label:g(`date_deleted`),value:ce(X.deleted),time:X.deleted},{label:g(`size`),value:X.isDirectory?`—`:ue(X.size)},...X.ownerName||X.owner?[{label:g(`owner`),value:X.ownerName??X.owner??``}]:[],{label:g(`status`),value:X.isOrphan?g(X.hasContent?`record_missing`:`metadata_only`):X.hasContent?g(`restorable`):g(`other_profile`)}]}:null,Qn=K.length>1?c(g,K.length,`k_1_item_selected`,`count_items_selected`):void 0,$n=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${Zn?.path??``}|${Zn?.modified??0}|${Qn??``}`;$n.current!==e&&($n.current=e,Qe?.(Zn,Qn))},[Zn,Qn,Qe]);let er=ln?g(`reading`):c(g,B.length,`k_1_item`,`count_items`)+(A.size>0?` · ${g(`count_selected`,{count:A.size})}`:``);(0,f.useEffect)(()=>{yt?.(er)},[er,yt]);let Z=Math.max(_t,pe+20),tr=!(a?.open&&a.query.trim().length>0)&&B.length>80,nr=kn===`list`&&Et,Q=(0,f.useMemo)(()=>{if(!nr)return B.map(e=>({kind:`row`,entry:e}));let e=[];for(let t of Nn){e.push({kind:`header`,group:t});for(let n of t.items)e.push({kind:`row`,entry:n})}return e},[nr,Nn,B]),rr=(0,f.useMemo)(()=>{if(!nr)return null;let e=Array(Q.length+1);e[0]=0;for(let t=0;t<Q.length;t++)e[t+1]=e[t]+(Q[t].kind===`header`?vt:Z);return e},[nr,Q,Z]),ir=Math.max(1,Math.ceil(Math.max(Cn,Z*8)/Z)),ar,or,sr;if(nr&&rr){sr=rr[Q.length];let e=0,t=Q.length;if(tr){let n=0,r=Q.length;for(;n<r;){let e=Math.floor((n+r)/2);rr[e+1]<=xn?n=e+1:r=e}for(e=Math.max(0,n-4),t=e;t<Q.length&&rr[t]<xn+Cn+Z*4;)t++}ar=Q.slice(e,t),or=rr[e]}else{let e=tr?Math.min(Math.max(0,Math.floor(xn/Z)-4),Math.max(0,B.length-ir)):0,t=tr?B.slice(e,Math.min(B.length,e+ir+8)):B;sr=B.length*Z,ar=t.map(e=>({kind:`row`,entry:e})),or=e*Z}let cr=E?.id??null,lr=e=>{let t=mn.has(e.id),i=t&&cr===e.id;return(0,p.jsxs)(Rt,{$active:i,$busy:t,$checked:A.has(e.id),$columns:On,$height:Z,$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>zn(e,t),onContextMenu:t=>Yn(t,e),onDoubleClick:()=>{j(new Set([e.id])),_n(e.id),Ue?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Ze,{$checked:A.has(e.id),onClick:t=>{t.stopPropagation(),H([e.id])},onDoubleClick:e=>e.stopPropagation(),title:A.has(e.id)?g(`deselect`):g(`select`),type:`button`,children:A.has(e.id)&&(0,p.jsx)(n,{size:10})}),(0,p.jsxs)(Bt,{children:[(0,p.jsx)(Tt,{entry:e,size:pe}),(0,p.jsx)(`span`,{children:e.name}),t&&(0,p.jsx)(Dt,{active:i}),e.isOrphan&&(0,p.jsx)(tt,{tone:`amber`,children:g(e.hasContent?`record_missing`:`metadata_only`)}),w===`all`&&(e.ownerName||e.owner)&&(0,p.jsx)(tt,{title:e.owner??void 0,children:e.ownerName??e.owner}),w!==`all`&&e.owner&&(0,p.jsx)(tt,{title:e.owner,children:e.ownerName??g(`other_profile`)})]}),o.includes(`original`)&&(0,p.jsx)(Ht,{children:e.originalPath||`—`}),o.includes(`deleted`)&&(0,p.jsx)(Ut,{children:ce(e.deleted)}),o.includes(`size`)&&(0,p.jsx)(Wt,{children:e.isDirectory?`—`:ue(e.size)}),o.includes(`type`)&&(0,p.jsx)(Gt,{children:g(wt(e))}),(0,p.jsxs)(Kt,{children:[w!==`orphans`&&!e.isOrphan&&e.hasContent&&(w===`all`||e.removable)&&(0,p.jsx)(qt,{onClick:t=>{t.stopPropagation(),Vn([e.id])},title:g(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(ht,{})}),(w===`orphans`?e.isOrphan:!e.isOrphan&&(w===`all`||e.removable))&&(0,p.jsx)(qt,{$danger:!0,onClick:t=>{t.stopPropagation(),j(new Set([e.id])),P(`delete`)},title:e.isOrphan&&!e.hasContent?g(`remove_the_leftover_record`):g(`delete_permanently`),type:`button`,children:(0,p.jsx)(r,{size:13})})]})]},e.id)},ur=e=>{let t=e.items.map(e=>e.id),r=jn(t);return(0,p.jsxs)(zt,{children:[(0,p.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?g(`select_none`):g(`select_all`),onClick:()=>H(t),title:r.checked?g(`select_none`):g(`select_all`),type:`button`,children:r.checked?(0,p.jsx)(n,{size:10}):r.partial?(0,p.jsx)(d,{}):null}),g(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]},`group:${e.id}`)},dr=e=>{let t=mn.has(e.id);return(0,p.jsx)(Ot,{active:t&&cr===e.id,deleting:t,entry:e,gridSize:s,onMenu:t=>Yn(t,e),onSelect:t=>zn(e,t),onShow:()=>{j(new Set([e.id])),_n(e.id),Ue?.()},selected:A.has(e.id)},e.id)},fr=!!(E&&E.filesTotal&&E.filesTotal>0),pr=fr?Math.min(100,(E?.filesDone??0)/(E?.filesTotal??1)*100):E&&E.total>0?Math.min(100,E.done/E.total*100):0,mr=!E||!fr&&E.total===0;return(0,p.jsxs)(kt,{ref:En,onContextMenu:e=>Yn(e),children:[et&&(0,mt.createPortal)((0,p.jsxs)(p.Fragment,{children:[Vt.available&&(0,p.jsx)(ft,{onClick:e=>Vt.open(e.clientX,e.clientY),title:g(`selection_menu`),type:`button`,children:(0,p.jsx)(se,{size:16})}),(0,p.jsx)(pt,{}),(0,p.jsx)(At,{children:(0,p.jsx)(rt,{icon:(0,p.jsx)(e,{size:16}),onChange:e=>pn(e===`all`?`all`:e===`orphans`?`orphans`:`current`),options:[{value:`current`,label:g(`recycle_view_current`)},{value:`all`,label:g(`recycle_view_all`)},{value:`orphans`,label:g(`recycle_view_orphans`)}],tooltip:g(w===`current`?`recycle_view_current`:w===`all`?`recycle_view_all`:`recycle_view_orphans`),value:w})}),_&&w!==`current`&&(0,p.jsx)(ft,{disabled:S||sn,onClick:()=>void Gn(),title:g(sn?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(te,{size:16})}),w!==`orphans`&&(0,p.jsx)(ft,{disabled:S||q.length===0,onClick:()=>void Hn(),title:g(`restore`),type:`button`,children:(0,p.jsx)(ht,{height:16,width:16})}),(0,p.jsx)(jt,{disabled:S||J.length===0,onClick:()=>P(`delete`),title:g(`delete`),type:`button`,children:(0,p.jsx)(r,{size:16})}),w===`orphans`?_&&(0,p.jsx)(jt,{disabled:S||Rn.length===0,onClick:()=>P(`purge`),title:g(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(ee,{size:16})}):(0,p.jsx)(jt,{disabled:S||Ln.length===0,onClick:()=>P(`empty`),title:g(`empty`),type:`button`,children:(0,p.jsx)(ee,{size:16})})]}),et),hn&&(0,p.jsxs)(Xt,{children:[(0,p.jsx)(nt,{duration:700,head:`var(--accent-primary)`,size:12,track:`rgba(var(--accent-rgb), 0.25)`,width:1.5}),(0,p.jsxs)(Zt,{children:[(0,p.jsxs)(Qt,{children:[(0,p.jsx)(`span`,{children:g(hn===`purge`?`purging_orphaned_recycle_bin_records`:hn===`delete`?`deleting_from_the_recycle_bin`:`emptying_the_recycle_bin`)}),E&&(0,p.jsxs)($t,{children:[`${E.done} / ${E.total}`,fr?` · ${E.filesDone??0} / ${E.filesTotal??0}`:``]}),E?.name&&(0,p.jsx)(en,{children:E.name})]}),(0,p.jsx)(tn,{children:(0,p.jsx)(nn,{$indeterminate:mr,$percent:pr})})]})]}),cn&&(0,p.jsx)(Yt,{children:cn}),dn&&(0,p.jsx)(rn,{children:dn}),!dn&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Jt,{ref:In,children:kn===`grid`?(0,p.jsxs)(Ke,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},children:[B.length>0&&(0,p.jsxs)(Xe,{children:[(0,p.jsx)(u,{$checked:Y,$partial:!Y&&A.size>0,"aria-label":g(Y?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),Y?j(new Set):Bn()},title:g(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,p.jsx)(n,{size:10}):A.size>0?(0,p.jsx)(d,{}):null}),(0,p.jsx)(`span`,{children:g(Y?`select_none`:`select_all`)}),(0,p.jsx)(lt,{descending:M.descending,onChange:e=>$(e),onToggle:()=>$(M.column),options:gt,sort:M.column})]}),!ln&&An&&(0,p.jsx)(rn,{children:a?.open&&a.query.trim().length>0?g(`no_matching_items`):g(`the_recycle_bin_is_empty`)}),h?Nn.map(e=>{let t=e.items.map(e=>e.id),r=jn(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?g(`select_none`):g(`select_all`),onClick:()=>H(t),title:r.checked?g(`select_none`):g(`select_all`),type:`button`,children:r.checked?(0,p.jsx)(n,{size:10}):r.partial?(0,p.jsx)(d,{}):null}),g(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:s,children:e.items.map(dr)})]},e.id)}):B.length>0&&(0,p.jsx)(Pe,{$size:s,children:B.map(dr)})]}):(0,p.jsxs)(Mt,{children:[(0,p.jsxs)(Nt,{$columns:On,children:[(0,p.jsx)(u,{$checked:Y,$partial:!Y&&A.size>0,onClick:()=>Y?j(new Set):Bn(),title:g(Y?`select_none`:`select_all`),type:`button`,children:Y?(0,p.jsx)(n,{size:10}):A.size>0&&(0,p.jsx)(d,{})}),(0,p.jsxs)(Pt,{onClick:()=>$(`name`),type:`button`,children:[g(`name`),m(M,`name`)]}),o.includes(`original`)&&(0,p.jsxs)(Pt,{onClick:()=>$(`original`),type:`button`,children:[g(`original_location`),m(M,`original`)]}),o.includes(`deleted`)&&(0,p.jsxs)(Pt,{onClick:()=>$(`deleted`),type:`button`,children:[g(`date_deleted`),m(M,`deleted`)]}),o.includes(`size`)&&(0,p.jsxs)(Pt,{onClick:()=>$(`size`),type:`button`,children:[g(`size`),m(M,`size`)]}),o.includes(`type`)&&(0,p.jsxs)(Pt,{onClick:()=>$(`type`),type:`button`,children:[g(`type`),m(M,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Ft,{onScroll:e=>Sn(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&j(new Set)},ref:Dn,children:[!ln&&An&&(0,p.jsx)(rn,{children:a?.open&&a.query.trim().length>0?g(`no_matching_items`):g(`the_recycle_bin_is_empty`)}),tr?(0,p.jsx)(It,{onClick:e=>{e.target===e.currentTarget&&j(new Set)},style:{height:sr},children:(0,p.jsx)(Lt,{style:{transform:`translateY(${or}px)`},children:ar.map(e=>e.kind===`header`?ur(e.group):lr(e.entry))})}):ar.map(e=>e.kind===`header`?ur(e.group):lr(e.entry))]})]})}),U.mounted&&W.length>0&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Be,{$open:U.expanded,onDoubleClick:I.reset,onPointerDown:I.onPointerDown,onPointerMove:I.onPointerMove,onPointerUp:I.onPointerUp,title:g(`drag_to_resize_double_click_to_reset`)}),(0,p.jsxs)(Ve,{$dragging:I.dragging,$open:U.expanded,"data-preview-strip":``,"data-strip-dragging":I.dragging?``:void 0,"data-strip-motion":U.animating?``:void 0,onTransitionEnd:U.onTransitionEnd,style:{height:U.expanded?I.height:0},children:[(0,p.jsxs)(Ge,{children:[Fn.length>0&&(0,p.jsx)(u,{$checked:G.checked,$partial:G.partial,"aria-label":G.checked?g(`select_none`):g(`select_all`),onClick:e=>{e.stopPropagation(),H(Fn)},title:G.checked?g(`select_none`):g(`select_all`),type:`button`,children:G.checked?(0,p.jsx)(n,{size:10}):G.partial?(0,p.jsx)(d,{}):null}),g(`preview`),(0,p.jsx)(Je,{children:W.length})]}),(0,p.jsx)(Ke,{children:Pn.map(e=>{let t=e.items.map(e=>e.id),r=jn(t);return(0,p.jsxs)(qe,{children:[(0,p.jsxs)(We,{children:[(0,p.jsx)(u,{$checked:r.checked,$partial:r.partial,"aria-label":r.checked?g(`select_none`):g(`select_all`),onClick:()=>H(t),title:r.checked?g(`select_none`):g(`select_all`),type:`button`,children:r.checked?(0,p.jsx)(n,{size:10}):r.partial?(0,p.jsx)(d,{}):null}),g(e.label),(0,p.jsx)(Ye,{children:e.items.length}),(0,p.jsx)(Re,{})]}),(0,p.jsx)(Pe,{$size:s,children:e.items.map(dr)})]},e.id)})})]})]})]}),yn&&(0,p.jsx)(Me,{items:Xn,onClose:()=>bn(null),x:yn.x,y:yn.y}),(0,p.jsx)(Se,{confirmLabel:g(N===`empty`?`empty_the_bin`:N===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:N===`empty`?c(g,Ln.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):N===`purge`?c(g,Rn.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):c(g,J.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>P(null),onConfirm:()=>{N===`empty`?Wn():N===`purge`?Kn():Un()},open:N!==null,title:g(N===`empty`?`empty_the_recycle_bin`:N===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){vn(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return it(`yafm.recycle.sort`,n),n})}}function St(e,t){switch(t){case`name`:return e.name;case`original`:return e.originalPath;case`deleted`:return e.deleted;case`size`:return e.size;case`type`:return wt(e)}}function Ct(e,t,n){return n===`deleted`||n===`size`?Number(e)-Number(t):n===`type`?bt.compare(String(e),String(t)):yt.compare(String(e),String(t))}function m(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function wt(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function Tt({entry:e,size:t=18,near:n=!0}){let r=we(n?e.originalPath:null,e.isDirectory,t>32);return(0,p.jsx)(Vt,{$size:t,children:r?(0,p.jsx)(`img`,{alt:``,height:t,src:r,width:t}):e.isDirectory?(0,p.jsx)(ae,{size:t}):(0,p.jsx)(oe,{size:t})})}function Et(e){let[t,n]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{let r=e.current;if(!r||t)return;if(!(`IntersectionObserver`in window)){n(!0);return}let i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n(!0),i.disconnect())},{rootMargin:`300px`});return i.observe(r),()=>i.disconnect()},[t]),t}function Dt({active:e}){let t=ie();return(0,p.jsxs)(et,{gap:4,tone:e?`accent`:`danger`,title:t(`deleting_from_the_recycle_bin`),children:[(0,p.jsx)(nt,{duration:700,head:e?`var(--accent-primary)`:`#f87171`,size:7,track:e?`rgba(var(--accent-rgb), 0.3)`:`rgba(248, 113, 113, 0.3)`,width:1.5}),t(`deleting`)]})}function Ot({entry:e,gridSize:t,selected:n,deleting:r,active:i,onSelect:ee,onShow:a,onMenu:te}){let ne=(0,f.useRef)(null),re=Et(ne),[ie,o]=(0,f.useState)(!1),ae=!e.isDirectory&&e.hasContent&&re?e.contentPath||e.originalPath:null,oe=_e(ae,192,e.deleted),se=oe!==null&&!ie;return(0,p.jsxs)(Ue,{$busy:r&&!i,$current:i,$dim:!1,$image:se,$selected:n,"data-search-block":`true`,onClick:ee,onContextMenu:te,onDoubleClick:a,ref:ne,title:e.originalPath||e.name,children:[(0,p.jsx)(Qe,{children:se?(0,p.jsx)(`img`,{alt:``,decoding:`async`,loading:`lazy`,onError:()=>o(!0),src:oe}):(0,p.jsx)(Le,{children:(0,p.jsx)(Tt,{entry:e,near:re,size:$e(t)})})}),(0,p.jsxs)(g,{children:[(0,p.jsx)(ze,{children:e.name}),r&&(0,p.jsx)(Dt,{active:i})]})]})}var kt=s.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,At=s.div`
    display: flex;
    align-items: center;
    height: 100%;
`,jt=s(ft)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Mt=s.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Nt=s.div`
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
`,Pt=s.button`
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
`,Ft=s.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,It=s.div`
    position: relative;
`,Lt=s.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,Rt=s.div`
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
`,zt=s(We)`
    flex: 0 0 ${vt}px;
    height: ${vt}px;
    box-sizing: border-box;
    margin: 0;
    padding: 0 12px;
`,h=s.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bt=s(h)`
    display: flex;
    align-items: center;
    gap: 9px;
`,g=s(He)`
    user-select: none;
`,Vt=s.span`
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
`,Ht=s(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ut=s(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Wt=s(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Gt=s(h)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Kt=s.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,qt=s.button`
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
`,Jt=s.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Yt=s.p`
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
`,Xt=s.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(var(--accent-rgb), 0.08);
`,Zt=s.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
`,Qt=s.div`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    font-size: 11px;
    color: var(--text-primary);
`,$t=s.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,en=s.span`
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tn=s.span`
    display: block;
    height: 3px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.16);
`,nn=s.span`
    display: block;
    width: ${({$indeterminate:e,$percent:t})=>e?`35%`:`${t}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-primary);
    opacity: ${({$indeterminate:e})=>e?.55:1};
    transition: width 120ms linear;
`,rn=s.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{xt as RecycleView};