import{Dr as e,Er as t,Fi as n,Mi as r,Ni as i,Si as a,Ti as o,Vr as s,an as c,ki as l,ln as u,un as ee,xi as d}from"./scrollbars-6M1_Fk_3.js";import{Ct as f,Gn as p,Nt as m,Vt as h,X as g,Zt as _,n as v,qn as y,r as b}from"./main-eQu2ZRDE.js";import{t as x}from"./textSearch-WvVG2Wwa.js";var S=n(i(),1),C=r();async function w(){let e=await y();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return T(await p(t))}catch{}return o.available?(await o.request(`fs.visits`)).entries:[]}async function te(){o.available&&await o.request(`fs.visits.clear`)}function T(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}function E(e,t){if(!t?.open||t.query.trim().length===0)return e;let n={query:t.query,matchCase:t.matchCase,regex:t.regex};return e.filter(e=>h(e.name,n)||h(e.path,n))}var D=a();function O({onOpen:n,toolbarSlot:r,onStatusChange:i,find:a,onSearchMatches:l}){let p=d(),[h,y]=S.useState([]),[T,O]=S.useState(!0),[V,H]=S.useState(!1),[U,W]=S.useState(null),G=S.useRef(null),K=S.useCallback(()=>void 0,[]),q=S.useCallback((e=!1)=>{e||O(!0),w().then(e=>{y(e),O(!1)},()=>O(!1))},[]);S.useEffect(()=>{if(q(),o.available)return o.on(e=>{e.type===`history.changed`&&q(!0)})},[q]);let J=!!(a?.open&&a.query.trim().length>0),Y=S.useMemo(()=>E(h,a),[h,a?.open,a?.query,a?.matchCase,a?.regex]),X=[];for(let e of Y){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=X[X.length-1];r?.key===n?r.items.push(e):X.push({key:n,at:e.at,items:[e]})}let Z=X.find(e=>e.key===U)??X[0],Q=J?Y.length:Z?.items.length??0,$=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),i=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return i(t,n)?p(`today`):i(t,r)?p(`yesterday`):t.toLocaleDateString()};S.useEffect(()=>{i?.(T?p(`scanning`):s(p,Q,`k_1_item`,`count_items`))},[T,Q,i,p]),x(G,J?a??null:null,`[data-search-block]`,K,[Y,J]),S.useEffect(()=>{l?.(J?Y.length:0)},[J,Y.length,l]);let ne=async()=>{H(!1),W(null),await te(),y([])},re=async(e,t)=>{if(!g(e.path))try{let[t]=await _([e.path]);if(!t?.exists){m(p(`the_path_no_longer_exists`));return}}catch{}n(e.path,t)};return D.jsxs(k,{children:[r&&C.createPortal(D.jsxs(D.Fragment,{children:[D.jsx(b,{}),D.jsx(v,{disabled:h.length===0,onClick:()=>H(!0),title:p(`clear_history`),type:`button`,children:D.jsx(c,{size:16})})]}),r),!T&&h.length===0?D.jsx(B,{children:p(`no_history_yet`)}):!T&&J&&Y.length===0?D.jsx(B,{children:p(`no_matching_items`)}):D.jsxs(A,{children:[!J&&D.jsx(j,{children:X.map(e=>D.jsxs(M,{$active:Z?.key===e.key,onClick:()=>W(e.key),title:$(e.at),type:`button`,children:[D.jsx(`span`,{children:$(e.at)}),D.jsx(N,{children:e.items.length})]},e.key))}),D.jsx(P,{ref:G,children:(J?Y:Z?.items??[]).map((n,r)=>D.jsxs(F,{"data-search-block":``,onClick:e=>void re(n,e.ctrlKey||e.metaKey),title:n.path,type:`button`,children:[D.jsx(I,{children:n.isDirectory?D.jsx(ee,{size:16}):D.jsx(u,{size:16})}),D.jsx(L,{children:n.name}),D.jsx(R,{children:n.path}),D.jsx(z,{children:J?`${e(n.at)} ${t(n.at)}`:t(n.at)})]},`${n.path}-${n.at}-${r}`))})]}),D.jsx(f,{confirmLabel:p(`clear`),danger:!0,message:p(`history_clear_note`),onCancel:()=>H(!1),onConfirm:()=>void ne(),open:V,title:p(`clear_history`)})]})}var k=l.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,A=l.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,j=l.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,M=l.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    padding: 8px 10px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 12px;
    font-weight: ${({$active:e})=>e?600:400};
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`,N=l.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,P=l.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,F=l.button`
    display: grid;
    grid-template-columns: 22px minmax(120px, 1fr) minmax(160px, 2fr) auto;
    align-items: center;
    gap: 10px;
    padding: 7px 10px;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.08);
        color: var(--text-primary);
    }
`,I=l.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,L=l.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,R=l.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,z=l.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,B=l.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{O as HistoryView};