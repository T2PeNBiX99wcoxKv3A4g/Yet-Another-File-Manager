import{A as e,C as t,N as n,S as r,k as i}from"./dist-Ct-XC0S-.js";import{h as ee,k as a,p as te,w as o}from"./theme-C8KR5QIf.js";import{F as s,O as ne,ct as c,j as re,m as ie,p as ae,t as oe,w as se,z as ce}from"./ConfirmDialog-iBbsLSgz.js";import{Ct as le,D as ue,Et as de,Ft as fe,Gt as pe,It as me,O as he,Ot as ge,Tt as _e,Xt as l,Zt as ve,at as ye,et as be,ht as xe,n as u,nt as d,ot as Se,r as Ce,rn as we,st as Te,vt as Ee,wt as De}from"./main-CCJBdrBz.js";import{t as Oe}from"./textSearch-BuLw5Cet.js";var ke=a(),f=n(e()),p=t(),m=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]});function h({onOpenLocation:e,find:t,onSearchMatches:n,selectMatchesToken:i,onShowDetails:a,onPreviewChange:c,platform:_e,toolbarSlot:h,onStatusChange:y}){let x=r(),S=he(`recycle`),Qe=_e===`windows`,[C,$e]=(0,f.useState)([]),[w,T]=(0,f.useState)([]),[E,D]=(0,f.useState)(!1),[et,O]=(0,f.useState)(null),[tt,k]=(0,f.useState)(!0),[A,j]=(0,f.useState)(!1),[M,nt]=(0,f.useState)(null),[N,rt]=(0,f.useState)(!1),[P,F]=(0,f.useState)(()=>new Set),[it,at]=(0,f.useState)(null),[I,ot]=(0,f.useState)(()=>{let e=ye(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[L,R]=(0,f.useState)(null),[z,B]=(0,f.useState)(null),st=(0,f.useRef)(null),V=(0,f.useCallback)(async()=>{k(!0),nt(null);try{$e(await ne(N))}catch(e){nt(e instanceof Error?e.message:String(e))}finally{k(!1)}},[N]),ct=(0,f.useCallback)(async()=>{try{$e(await ne(N))}catch{}},[N]);(0,f.useEffect)(()=>{V()},[V]),(0,f.useEffect)(()=>{let e=window.setInterval(()=>void ct(),1e4);return()=>window.clearInterval(e)},[ct]),(0,f.useEffect)(()=>{N||(T([]),D(!1),O(null))},[N]),(0,f.useEffect)(()=>{F(e=>{let t=new Set(C.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[C]);let H=(0,f.useMemo)(()=>{let e=new Set(C.map(e=>e.id));return[...C,...w.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=Ae(e,t,I.column);return I.descending?-n:n})},[C,w,I]),U=(0,f.useMemo)(()=>!t?.open||t.query.trim().length===0?H:H.filter(e=>we(e.name,t)||we(e.originalPath,t)),[H,t?.open,t?.query,t?.matchCase,t?.regex]),lt=t?.open&&t.query.trim().length>0?U.length===0:H.length===0,ut=(0,f.useRef)(null);Oe(ut,t??null,`[data-search-block]`,n??(()=>void 0),[H]),(0,f.useEffect)(()=>{F(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,f.useEffect)(()=>{i&&F(new Set(U.map(e=>e.id)))},[i]);let W=(0,f.useMemo)(()=>H.filter(e=>P.has(e.id)),[H,P]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),dt=(e,t)=>{let n=t.ctrlKey||t.metaKey;F(r=>{if(t.shiftKey&&it){let t=H.findIndex(e=>e.id===it),i=H.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,ee=Math.min(t,i),a=Math.max(t,i);for(let t=ee;t<=a;t++)e.add(H[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),at(e.id)},q=(0,f.useCallback)(()=>F(new Set(U.map(e=>e.id))),[U]),J=U.length>0&&U.every(e=>P.has(e.id)),Y=(0,f.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){j(!0);try{let t=await s(e);t.ok||await d(o(x,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),F(new Set),await V()}finally{j(!1)}}},[V,G,x]),ft=(0,f.useCallback)(async()=>{let e=K.map(e=>e.id);if(B(null),e.length!==0){j(!0);try{let t=await ae(e);!t.ok&&!t.cancelled&&await d(o(x,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),F(new Set),await V()}finally{j(!1)}}},[K,V,x]),pt=async()=>{B(null),j(!0);try{let e=await ie(N);!e.ok&&e.failed&&await d(o(x,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),F(new Set),await V()}finally{j(!1)}},mt=async()=>{j(!0),O(null);try{let e=await se();if(e.cancelled){O(`Elevation was declined — nothing was read.`);return}if(e.failed){O(`The elevated helper could not produce a report. Try again.`);return}T(e.entries),D(!0)}finally{j(!1)}},ht=async()=>{j(!0),B(null);try{await re(),T([]),D(!1),O(null),await V()}finally{j(!1)}},gt=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},_t=e=>{navigator.clipboard.writeText(e.originalPath)},vt=(e,t)=>{e.preventDefault(),t&&!P.has(t.id)&&F(new Set([t.id])),R({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(ue(`recycle`,P.size>0?(e,t)=>R({x:e,y:t}):null),()=>ue(`recycle`,null)),[P]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&B(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(F(new Set),R(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let yt=[{label:x(`restore`),icon:(0,p.jsx)(m,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:x(`delete_permanently`),icon:(0,p.jsx)(l,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>B(`delete`)},{label:x(`properties`),icon:(0,p.jsx)(ge,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&ce(e.id)}},{label:x(`open_original_location`),icon:(0,p.jsx)(de,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&gt(e)}},{label:x(`copy_original_path`),icon:(0,p.jsx)(Ee,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&_t(e)}},{label:x(`select_all`),separatorBefore:!0,onSelect:q},{label:x(`refresh`),icon:(0,p.jsx)(pe,{size:14}),onSelect:()=>void V()}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:x(`type`),value:x(_(X))},{label:x(`original_location`),value:X.originalPath},{label:x(`date_deleted`),value:ee(X.deleted),time:X.deleted},{label:x(`size`),value:X.isDirectory?`—`:te(X.size)},...X.owner?[{label:x(`owner`),value:X.owner}]:[],{label:x(`status`),value:X.isOrphan?x(`metadata_only`):X.removable?x(`restorable`):x(`other_profile`)}]}:null,Q=W.length>1?o(x,W.length,`k_1_item_selected`,`count_items_selected`):void 0,bt=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${Q??``}`;bt.current!==e&&(bt.current=e,c?.(Z,Q))},[Z,Q,c]);let xt=tt?x(`reading`):o(x,H.length,`k_1_item`,`count_items`)+(P.size>0?` · ${x(`count_selected`,{count:P.size})}`:``);return(0,f.useEffect)(()=>{y?.(xt)},[xt,y]),(0,p.jsxs)(Me,{ref:st,onContextMenu:e=>vt(e),children:[h&&(0,ke.createPortal)((0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Ce,{}),(0,p.jsx)(Ne,{$on:N,onClick:()=>rt(e=>!e),title:x(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,p.jsx)(De,{size:16})}),N&&Qe&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(u,{disabled:A||E,onClick:()=>void mt(),title:x(E?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(fe,{size:16})}),E&&w.length>0&&(0,p.jsx)(v,{disabled:A,onClick:()=>B(`purge`),title:x(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(le,{size:16})})]}),(0,p.jsx)(u,{disabled:A||G.length===0,onClick:()=>void Y(),title:x(`restore`),type:`button`,children:(0,p.jsx)(m,{height:16,width:16})}),(0,p.jsx)(v,{disabled:A||K.length===0,onClick:()=>B(`delete`),title:x(`delete`),type:`button`,children:(0,p.jsx)(l,{size:16})}),(0,p.jsx)(v,{disabled:A||H.length===0,onClick:()=>B(`empty`),title:x(`empty`),type:`button`,children:(0,p.jsx)(ve,{size:16})}),(0,p.jsx)(u,{onClick:()=>void V(),title:x(`refresh`),type:`button`,children:(0,p.jsx)(pe,{size:16})}),S.available&&(0,p.jsx)(u,{onClick:e=>S.open(e.clientX,e.clientY),title:x(`selection_menu`),type:`button`,children:(0,p.jsx)(me,{size:16})})]}),h),et&&(0,p.jsx)(Xe,{children:et}),M&&(0,p.jsx)(Ze,{children:M}),!M&&(0,p.jsx)(Ye,{children:(0,p.jsxs)(Pe,{ref:ut,children:[(0,p.jsxs)(Fe,{children:[(0,p.jsx)(ze,{$checked:J,$partial:!J&&P.size>0,onClick:()=>J?F(new Set):q(),title:x(J?`select_none`:`select_all`),type:`button`,children:J?(0,p.jsx)(xe,{size:9}):P.size>0&&(0,p.jsx)(Be,{})}),(0,p.jsxs)(b,{onClick:()=>$(`name`),type:`button`,children:[x(`name`),g(I,`name`)]}),(0,p.jsxs)(b,{onClick:()=>$(`original`),type:`button`,children:[x(`original_location`),g(I,`original`)]}),(0,p.jsxs)(b,{onClick:()=>$(`deleted`),type:`button`,children:[x(`date_deleted`),g(I,`deleted`)]}),(0,p.jsxs)(b,{onClick:()=>$(`size`),type:`button`,children:[x(`size`),g(I,`size`)]}),(0,p.jsxs)(b,{onClick:()=>$(`type`),type:`button`,children:[x(`type`),g(I,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Ie,{onClick:e=>{e.target===e.currentTarget&&F(new Set)},children:[!tt&&lt&&(0,p.jsx)(Ze,{children:t?.open&&t.query.trim().length>0?x(`no_matching_items`):x(`the_recycle_bin_is_empty`)}),H.map(e=>(0,p.jsxs)(Le,{$checked:P.has(e.id),$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>dt(e,t),onContextMenu:t=>vt(t,e),onDoubleClick:()=>{F(new Set([e.id])),at(e.id),a?.()},title:e.owner?`${e.originalPath} · ${e.owner}`:e.originalPath,children:[(0,p.jsx)(Re,{$checked:P.has(e.id),children:P.has(e.id)&&(0,p.jsx)(xe,{size:9})}),(0,p.jsxs)(Ve,{children:[(0,p.jsx)(je,{entry:e}),(0,p.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,p.jsx)(Je,{children:x(`metadata_only`)}),e.owner&&(0,p.jsx)(Je,{$other:!0,children:x(`other_profile`)})]}),(0,p.jsx)(He,{children:e.originalPath}),(0,p.jsx)(Ue,{children:(0,p.jsx)(Te,{value:e.deleted})}),(0,p.jsx)(We,{children:e.isDirectory?`—`:te(e.size)}),(0,p.jsx)(Ge,{children:x(_(e))}),(0,p.jsxs)(Ke,{children:[e.removable&&!e.isOrphan&&(0,p.jsx)(qe,{onClick:t=>{t.stopPropagation(),s([e.id]).then(V)},title:x(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(m,{})}),e.removable&&(0,p.jsx)(qe,{$danger:!0,onClick:t=>{t.stopPropagation(),F(new Set([e.id])),B(`delete`)},title:e.isOrphan?x(`remove_the_leftover_record`):x(`delete_permanently`),type:`button`,children:(0,p.jsx)(l,{size:13})})]})]},e.id))]})]})}),L&&(0,p.jsx)(be,{items:yt,onClose:()=>R(null),x:L.x,y:L.y}),(0,p.jsx)(oe,{confirmLabel:x(z===`empty`?`empty_the_bin`:z===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:z===`empty`?o(x,H.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):z===`purge`?x(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):o(x,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>B(null),onConfirm:()=>{z===`empty`?pt():z===`purge`?ht():ft()},open:z!==null,title:x(z===`empty`?`empty_the_recycle_bin`:z===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){ot(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return Se(`yafm.recycle.sort`,n),n})}}function Ae(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return _(e).localeCompare(_(t),void 0,{sensitivity:`base`})}}function g(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function _(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function je({entry:e}){let t=c(e.originalPath,e.isDirectory);return(0,p.jsx)(S,{children:t?(0,p.jsx)(`img`,{alt:``,height:18,src:t,width:18}):e.isDirectory?(0,p.jsx)(de,{}):(0,p.jsx)(_e,{})})}var Me=i.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Ne=i(u)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,v=i(u)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Pe=i.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,y=`24px minmax(0, 1.2fr) minmax(0, 1.6fr) 150px 90px 80px 58px`,Fe=i.div`
    display: grid;
    grid-template-columns: ${y};
    gap: 14px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`,b=i.button`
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
`,Ie=i.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Le=i.div`
    display: grid;
    grid-template-columns: ${y};
    gap: 14px;
    align-items: center;
    padding: 8px 12px;
    border: 1px solid ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.38)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.1)`:`transparent`};
    font-size: 13px;
    color: var(--text-secondary);
    opacity: ${({$orphan:e})=>e?.72:1};
    cursor: default;
    user-select: none;

    &:hover {
        border-color: var(--border-color);
        background: var(--bg-card-hover);
        color: var(--text-primary);
        opacity: 1;
    }

    &:hover button {
        opacity: 1;
    }
`,x=i.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Re=i.span`
    display: grid;
    place-items: center;
    width: 15px;
    height: 15px;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`var(--accent-primary)`:`transparent`};
    color: #fff;
`,ze=i.button`
    display: grid;
    place-items: center;
    width: 15px;
    height: 15px;
    padding: 0;
    border: 1px solid ${({$checked:e,$partial:t})=>e||t?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e,$partial:t})=>e||t?`var(--accent-primary)`:`transparent`};
    color: #fff;
    cursor: pointer;
    transition: border-color 120ms ease, background 120ms ease;

    &:hover {
        border-color: var(--border-color-focus);
    }
`,Be=i.span`
    width: 7px;
    height: 1.5px;
    border-radius: 1px;
    background: #fff;
`,Ve=i(x)`
    display: flex;
    align-items: center;
    gap: 9px;
`,S=i.span`
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`,He=i(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ue=i(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,We=i(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ge=i(x)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ke=i.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,qe=i.button`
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
`,Je=i.span`
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$other:e})=>e?`rgba(148, 163, 184, 0.35)`:`rgba(251, 191, 36, 0.35)`};
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    color: ${({$other:e})=>e?`var(--text-muted)`:`#fcd34d`};
    white-space: nowrap;
`,Ye=i.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Xe=i.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,Ze=i.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{h as RecycleView};