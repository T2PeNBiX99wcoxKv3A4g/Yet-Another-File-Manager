import{A as e,C as t,E as n,P as r,S as i,j as a}from"./dist-CYaT4qoF.js";import{h as o,k as ee,p as te,w as s}from"./theme-DZeTjFF1.js";import{B as ne,F as re,L as ie,M as ae,O as oe,W as se,_ as ce,f as c,pt as l,t as le,v as ue}from"./ConfirmDialog-C2qsyCJa.js";import{Ct as de,Dt as fe,Ft as pe,O as me,Pt as he,St as ge,Tt as _e,Xt as ve,Yt as u,_t as ye,at as be,k as xe,mt as Se,n as d,nn as Ce,ot as we,r as Te,tt as Ee,wt as De}from"./main-8NYYZAjh.js";import{t as Oe}from"./textSearch-Ca8PW7PQ.js";var ke=ee(),f=r(a()),p=t(),m=e=>(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,...e,children:[(0,p.jsx)(`path`,{d:`M4 10a8 8 0 1 1 2.3 5.7`}),(0,p.jsx)(`path`,{d:`M4 4v6h6`})]}),h=38;function g({onOpenLocation:e,find:t,onSearchMatches:r,selectMatchesToken:a,onShowDetails:ee,onPreviewChange:l,platform:De,toolbarSlot:g,onStatusChange:b}){let S=i(),C=xe(`recycle`),et=De===`windows`,[w,tt]=(0,f.useState)([]),[T,E]=(0,f.useState)([]),[D,O]=(0,f.useState)(!1),[nt,k]=(0,f.useState)(null),[rt,it]=(0,f.useState)(!0),[A,j]=(0,f.useState)(!1),[at,ot]=(0,f.useState)(null),[M,st]=(0,f.useState)(!1),[N,P]=(0,f.useState)(()=>new Set),[ct,lt]=(0,f.useState)(null),[F,ut]=(0,f.useState)(()=>{let e=be(`yafm.recycle.sort`);return e?.column?{column:e.column,descending:e.descending===!0}:{column:`name`,descending:!1}}),[I,L]=(0,f.useState)(null),[R,z]=(0,f.useState)(null),[dt,ft]=(0,f.useState)(0),[pt,mt]=(0,f.useState)(600),ht=(0,f.useRef)(null),gt=(0,f.useRef)(null),B=(0,f.useCallback)(async()=>{it(!0),ot(null);try{tt(await ae(M))}catch(e){ot(e instanceof Error?e.message:String(e))}finally{it(!1)}},[M]),V=(0,f.useCallback)(async()=>{try{tt(await ae(M))}catch{}},[M]);(0,f.useEffect)(()=>{B()},[B]),(0,f.useEffect)(()=>{if(!n.available)return;let e=n.on(e=>{e.type===`recycle.changed`&&V()}),t=()=>void V();return window.addEventListener(`focus`,t),()=>{e(),window.removeEventListener(`focus`,t)}},[V]),(0,f.useEffect)(()=>{if(!n.available)return;let e=!0,t;return ie().then(n=>{e&&!n&&(t=window.setInterval(()=>void V(),3e4))}).catch(()=>void 0),()=>{e=!1,t!==void 0&&window.clearInterval(t)}},[V]),(0,f.useEffect)(()=>{let e=gt.current;if(!e)return;let t=()=>mt(e.clientHeight);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,f.useEffect)(()=>{M||(E([]),O(!1),k(null))},[M]),(0,f.useEffect)(()=>{P(e=>{let t=new Set(w.map(e=>e.id)),n=new Set([...e].filter(e=>t.has(e)));return n.size===e.size?e:n})},[w]);let H=(0,f.useMemo)(()=>{let e=new Set(w.map(e=>e.id));return[...w,...T.filter(t=>!e.has(t.id)).map(e=>({...e,removable:!1}))].sort((e,t)=>{let n=Ae(e,t,F.column);return F.descending?-n:n})},[w,T,F]),U=(0,f.useMemo)(()=>!t?.open||t.query.trim().length===0?H:H.filter(e=>Ce(e.name,t)||Ce(e.originalPath,t)),[H,t?.open,t?.query,t?.matchCase,t?.regex]),_t=t?.open&&t.query.trim().length>0?U.length===0:H.length===0,vt=(0,f.useRef)(null);Oe(vt,t??null,`[data-search-block]`,r??(()=>void 0),[H]),(0,f.useEffect)(()=>{P(new Set)},[t?.open,t?.query,t?.matchCase,t?.regex]),(0,f.useEffect)(()=>{a&&P(new Set(U.map(e=>e.id)))},[a]);let W=(0,f.useMemo)(()=>H.filter(e=>N.has(e.id)),[H,N]),G=W.filter(e=>e.removable&&!e.isOrphan),K=W.filter(e=>e.removable),yt=(e,t)=>{let n=t.ctrlKey||t.metaKey;P(r=>{if(t.shiftKey&&ct){let t=H.findIndex(e=>e.id===ct),i=H.findIndex(t=>t.id===e.id);if(t>=0&&i>=0){let e=n?new Set(r):new Set,a=Math.min(t,i),o=Math.max(t,i);for(let t=a;t<=o;t++)e.add(H[t].id);return e}}if(n){let t=new Set(r);return t.delete(e.id)||t.add(e.id),t}return new Set([e.id])}),lt(e.id)},q=(0,f.useCallback)(()=>P(new Set(U.map(e=>e.id))),[U]),J=U.length>0&&U.every(e=>N.has(e.id)),Y=(0,f.useCallback)(async()=>{let e=G.map(e=>e.id);if(e.length!==0){j(!0);try{let t=await ne(e);!t.ok&&!t.cancelled&&await c(s(S,e.length,`restored_done_of_1_item`,`restored_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await B()}finally{j(!1)}}},[B,G,S]),bt=(0,f.useCallback)(async()=>{let e=K.map(e=>e.id);if(z(null),e.length!==0){j(!0);try{let t=await ce(e);!t.ok&&!t.cancelled&&await c(s(S,e.length,`deleted_done_of_1_item`,`deleted_done_of_total_items`,{done:t.done,total:e.length})),P(new Set),await B()}finally{j(!1)}}},[K,B,S]),xt=async()=>{z(null),j(!0);try{let e=await ue(M);!e.ok&&e.failed&&await c(s(S,e.failed,`k_1_item_could_not_be_deleted`,`count_items_could_not_be_deleted`,{count:e.failed})),P(new Set),await B()}finally{j(!1)}},St=async()=>{j(!0),k(null);try{let e=await oe();if(e.cancelled){k(`Elevation was declined — nothing was read.`);return}if(e.failed){k(`The elevated helper could not produce a report. Try again.`);return}E(e.entries),O(!0)}finally{j(!1)}},Ct=async()=>{j(!0),z(null);try{await re(),E([]),O(!1),k(null),await B()}finally{j(!1)}},wt=t=>{let n=Math.max(t.originalPath.lastIndexOf(`\\`),t.originalPath.lastIndexOf(`/`));e(n>0?t.originalPath.slice(0,n):t.originalPath)},Tt=e=>{navigator.clipboard.writeText(e.originalPath)},Et=(e,t)=>{e.preventDefault(),t&&!N.has(t.id)&&P(new Set([t.id])),L({x:e.clientX,y:e.clientY})};(0,f.useEffect)(()=>(me(`recycle`,N.size>0?(e,t)=>L({x:e,y:t}):null),()=>me(`recycle`,null)),[N]),(0,f.useEffect)(()=>{let e=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`?(e.preventDefault(),q()):e.key===`delete`?(e.preventDefault(),K.length>0&&z(`delete`)):e.key===`Enter`&&G.length>0?(e.preventDefault(),Y()):e.key===`Escape`&&(P(new Set),L(null)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K.length,G.length,Y,q]);let Dt=[{label:S(`restore`),icon:(0,p.jsx)(m,{width:14,height:14}),disabled:G.length===0,onSelect:()=>void Y()},{label:S(`delete_permanently`),icon:(0,p.jsx)(u,{size:14}),danger:!0,disabled:K.length===0,onSelect:()=>z(`delete`)},{label:S(`properties`),icon:(0,p.jsx)(fe,{size:14}),disabled:W.length!==1,separatorBefore:!0,onSelect:()=>{let[e]=W;e&&se(e.id)}},{label:S(`open_original_location`),icon:(0,p.jsx)(_e,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&wt(e)}},{label:S(`copy_original_path`),icon:(0,p.jsx)(ye,{size:14}),disabled:W.length!==1,onSelect:()=>{let[e]=W;e&&Tt(e)}},{label:S(`select_all`),separatorBefore:!0,onSelect:q}],X=W.length>0?W[0]:null,Z=X?{name:X.name,path:X.contentPath||X.originalPath,isDirectory:X.isDirectory,size:X.size,modified:X.deleted,fields:[{label:S(`type`),value:S(v(X))},{label:S(`original_location`),value:X.originalPath||`—`},{label:S(`date_deleted`),value:o(X.deleted),time:X.deleted},{label:S(`size`),value:X.isDirectory?`—`:te(X.size)},...X.owner?[{label:S(`owner`),value:X.owner}]:[],{label:S(`status`),value:X.isOrphan?S(X.hasContent?`record_missing`:`metadata_only`):X.removable?S(`restorable`):S(`other_profile`)}]}:null,Q=W.length>1?s(S,W.length,`k_1_item_selected`,`count_items_selected`):void 0,Ot=(0,f.useRef)(``);(0,f.useEffect)(()=>{let e=`${Z?.path??``}|${Z?.modified??0}|${Q??``}`;Ot.current!==e&&(Ot.current=e,l?.(Z,Q))},[Z,Q,l]);let kt=rt?S(`reading`):s(S,H.length,`k_1_item`,`count_items`)+(N.size>0?` · ${S(`count_selected`,{count:N.size})}`:``);(0,f.useEffect)(()=>{b?.(kt)},[kt,b]);let At=!(t?.open&&t.query.trim().length>0)&&H.length>80,jt=Math.max(1,Math.ceil(Math.max(pt,304)/h)),Mt=At?Math.min(Math.max(0,Math.floor(dt/h)-4),Math.max(0,H.length-jt)):0,Nt=At?H.slice(Mt,Math.min(H.length,Mt+jt+8)):H,Pt=e=>(0,p.jsxs)(ze,{$checked:N.has(e.id),$orphan:e.isOrphan,"data-search-block":`true`,onClick:t=>yt(e,t),onContextMenu:t=>Et(t,e),onDoubleClick:()=>{P(new Set([e.id])),lt(e.id),ee?.()},title:[e.originalPath||e.contentPath,e.owner].filter(Boolean).join(` · `),children:[(0,p.jsx)(Be,{$checked:N.has(e.id),children:N.has(e.id)&&(0,p.jsx)(Se,{size:9})}),(0,p.jsxs)(Ue,{children:[(0,p.jsx)(je,{entry:e}),(0,p.jsx)(`span`,{children:e.name}),e.isOrphan&&(0,p.jsx)(Xe,{children:S(e.hasContent?`record_missing`:`metadata_only`)}),e.owner&&(0,p.jsx)(Xe,{$other:!0,children:S(`other_profile`)})]}),(0,p.jsx)(We,{children:e.originalPath||`—`}),(0,p.jsx)(Ge,{children:o(e.deleted)}),(0,p.jsx)(Ke,{children:e.isDirectory?`—`:te(e.size)}),(0,p.jsx)(qe,{children:S(v(e))}),(0,p.jsxs)(Je,{children:[e.removable&&!e.isOrphan&&(0,p.jsx)(Ye,{onClick:t=>{t.stopPropagation(),ne([e.id]).then(B)},title:S(`restore_to_its_original_folder`),type:`button`,children:(0,p.jsx)(m,{})}),e.removable&&(0,p.jsx)(Ye,{$danger:!0,onClick:t=>{t.stopPropagation(),P(new Set([e.id])),z(`delete`)},title:e.isOrphan&&!e.hasContent?S(`remove_the_leftover_record`):S(`delete_permanently`),type:`button`,children:(0,p.jsx)(u,{size:13})})]})]},e.id);return(0,p.jsxs)(Me,{ref:ht,onContextMenu:e=>Et(e),children:[g&&(0,ke.createPortal)((0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(Te,{}),(0,p.jsx)(Ne,{$on:M,onClick:()=>st(e=>!e),title:S(`show_metadata_records_whose_content_is_already_gone`),type:`button`,children:(0,p.jsx)(de,{size:16})}),M&&et&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(d,{disabled:A||D,onClick:()=>void St(),title:S(D?`the_administrator_view_is_already_loaded`:`ask_for_administrator_rights_and_list_every_profile_s_leftovers`),type:`button`,children:(0,p.jsx)(he,{size:16})}),D&&T.length>0&&(0,p.jsx)(y,{disabled:A,onClick:()=>z(`purge`),title:S(`delete_every_orphan`),type:`button`,children:(0,p.jsx)(ge,{size:16})})]}),(0,p.jsx)(d,{disabled:A||G.length===0,onClick:()=>void Y(),title:S(`restore`),type:`button`,children:(0,p.jsx)(m,{height:16,width:16})}),(0,p.jsx)(y,{disabled:A||K.length===0,onClick:()=>z(`delete`),title:S(`delete`),type:`button`,children:(0,p.jsx)(u,{size:16})}),(0,p.jsx)(y,{disabled:A||H.length===0,onClick:()=>z(`empty`),title:S(`empty`),type:`button`,children:(0,p.jsx)(ve,{size:16})}),C.available&&(0,p.jsx)(d,{onClick:e=>C.open(e.clientX,e.clientY),title:S(`selection_menu`),type:`button`,children:(0,p.jsx)(pe,{size:16})})]}),g),nt&&(0,p.jsx)(Qe,{children:nt}),at&&(0,p.jsx)($e,{children:at}),!at&&(0,p.jsx)(Ze,{children:(0,p.jsxs)(Pe,{ref:vt,children:[(0,p.jsxs)(Fe,{children:[(0,p.jsx)(Ve,{$checked:J,$partial:!J&&N.size>0,onClick:()=>J?P(new Set):q(),title:S(J?`select_none`:`select_all`),type:`button`,children:J?(0,p.jsx)(Se,{size:9}):N.size>0&&(0,p.jsx)(He,{})}),(0,p.jsxs)(x,{onClick:()=>$(`name`),type:`button`,children:[S(`name`),_(F,`name`)]}),(0,p.jsxs)(x,{onClick:()=>$(`original`),type:`button`,children:[S(`original_location`),_(F,`original`)]}),(0,p.jsxs)(x,{onClick:()=>$(`deleted`),type:`button`,children:[S(`date_deleted`),_(F,`deleted`)]}),(0,p.jsxs)(x,{onClick:()=>$(`size`),type:`button`,children:[S(`size`),_(F,`size`)]}),(0,p.jsxs)(x,{onClick:()=>$(`type`),type:`button`,children:[S(`type`),_(F,`type`)]}),(0,p.jsx)(`span`,{})]}),(0,p.jsxs)(Ie,{onScroll:e=>ft(e.currentTarget.scrollTop),onClick:e=>{e.target===e.currentTarget&&P(new Set)},ref:gt,children:[!rt&&_t&&(0,p.jsx)($e,{children:t?.open&&t.query.trim().length>0?S(`no_matching_items`):S(`the_recycle_bin_is_empty`)}),At?(0,p.jsx)(Le,{onClick:e=>{e.target===e.currentTarget&&P(new Set)},style:{height:H.length*h},children:(0,p.jsx)(Re,{style:{transform:`translateY(${Mt*h}px)`},children:Nt.map(Pt)})}):Nt.map(Pt)]})]})}),I&&(0,p.jsx)(Ee,{items:Dt,onClose:()=>L(null),x:I.x,y:I.y}),(0,p.jsx)(le,{confirmLabel:S(R===`empty`?`empty_the_bin`:R===`purge`?`delete_every_orphan`:`delete`),danger:!0,message:R===`empty`?s(S,H.length,`permanently_delete_1_item_this_cannot_be_undone`,`permanently_delete_count_items_this_cannot_be_undone`):R===`purge`?S(`permanently_delete_every_leftover_record_including_the_ones_owned_by_other_profiles_this_cannot_be_undone`):s(S,K.length,`permanently_delete_1_selected_item_this_cannot_be_undone`,`permanently_delete_count_selected_items_this_cannot_be_undone`),onCancel:()=>z(null),onConfirm:()=>{R===`empty`?xt():R===`purge`?Ct():bt()},open:R!==null,title:S(R===`empty`?`empty_the_recycle_bin`:R===`purge`?`delete_every_orphan`:`delete_permanently`)})]});function $(e){ut(t=>{let n=t.column===e?{column:e,descending:!t.descending}:{column:e,descending:e===`deleted`};return we(`yafm.recycle.sort`,n),n})}}function Ae(e,t,n){switch(n){case`name`:return e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`});case`original`:return e.originalPath.localeCompare(t.originalPath,void 0,{numeric:!0,sensitivity:`base`});case`deleted`:return e.deleted-t.deleted;case`size`:return e.size-t.size;case`type`:return v(e).localeCompare(v(t),void 0,{sensitivity:`base`})}}function _(e,t){return e.column===t?e.descending?` ↓`:` ↑`:``}function v(e){if(e.isDirectory)return`folder`;let t=e.name.lastIndexOf(`.`);return t>0&&t<e.name.length-1?e.name.slice(t+1).toUpperCase():`file`}function je({entry:e}){let t=l(e.originalPath,e.isDirectory);return(0,p.jsx)(C,{children:t?(0,p.jsx)(`img`,{alt:``,height:18,src:t,width:18}):e.isDirectory?(0,p.jsx)(_e,{}):(0,p.jsx)(De,{})})}var Me=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,Ne=e(d)`
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    background: ${({$on:e})=>e?`rgba(var(--accent-secondary-rgb), 0.16)`:`transparent`};
    border-color: ${({$on:e})=>e?`var(--border-color-hover)`:`transparent`};
`,y=e(d)`
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
    }
`,Pe=e.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
`,b=`24px minmax(0, 1.2fr) minmax(0, 1.6fr) 150px 90px 80px 58px`,Fe=e.div`
    display: grid;
    grid-template-columns: ${b};
    gap: 14px;
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`,x=e.button`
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
`,Ie=e.div`
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,Le=e.div`
    position: relative;
`,Re=e.div`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
`,ze=e.div`
    display: grid;
    grid-template-columns: ${b};
    gap: 14px;
    align-items: center;
    height: ${h}px;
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
`,S=e.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Be=e.span`
    display: grid;
    place-items: center;
    width: 15px;
    height: 15px;
    border: 1px solid ${({$checked:e})=>e?`var(--border-color-focus)`:`var(--border-color-hover)`};
    border-radius: 4px;
    background: ${({$checked:e})=>e?`var(--accent-primary)`:`transparent`};
    color: #fff;
`,Ve=e.button`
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
`,He=e.span`
    width: 7px;
    height: 1.5px;
    border-radius: 1px;
    background: #fff;
`,Ue=e(S)`
    display: flex;
    align-items: center;
    gap: 9px;
`,C=e.span`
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
`,We=e(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Ge=e(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,Ke=e(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
`,qe=e(S)`
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--text-muted);
`,Je=e.span`
    display: flex;
    justify-content: flex-end;
    gap: 3px;
`,Ye=e.button`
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
`,Xe=e.span`
    flex-shrink: 0;
    padding: 1px 6px;
    border: 1px solid ${({$other:e})=>e?`rgba(148, 163, 184, 0.35)`:`rgba(251, 191, 36, 0.35)`};
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 9px;
    color: ${({$other:e})=>e?`var(--text-muted)`:`#fcd34d`};
    white-space: nowrap;
`,Ze=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,Qe=e.p`
    padding: 8px 22px;
    border-bottom: 1px solid var(--border-color);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    color: #fcd34d;
`,$e=e.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{g as RecycleView};