import{Ar as e,Ei as t,Gr as n,Ii as r,Li as i,Ni as a,Ti as o,jr as s,ki as c,ln as l,mn as u,pn as d,zi as f}from"./scrollbars-D52j5MTj.js";import{At as p,Ct as m,Hn as h,Jt as g,Rt as _,Wn as v,X as y,n as b,r as x}from"./main-DdNz3Q6G.js";import{t as S}from"./textSearch-BIEn5f6f.js";var C=f(i(),1),w=r();async function ee(){let e=await v();if(e)try{let t=await fetch(`${e}/visits`,{cache:`no-cache`});if(t.ok)return T(await h(t))}catch{}return c.available?(await c.request(`fs.visits`)).entries:[]}async function te(){c.available&&await c.request(`fs.visits.clear`)}function T(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!Array.isArray(n)||n.length<4)continue;let[e,r,i,a]=n;typeof e==`string`&&typeof r==`string`&&typeof i==`boolean`&&typeof a==`number`&&t.push({path:e,name:r,isDirectory:i,at:a})}return t}function E(e,t){if(!t?.open||t.query.trim().length===0)return e;let n={query:t.query,matchCase:t.matchCase,regex:t.regex};return e.filter(e=>_(e.name,n)||_(e.path,n))}var D=t();function O({onOpen:t,toolbarSlot:r,onStatusChange:i,find:a,onSearchMatches:f}){let h=o(),[_,v]=C.useState([]),[T,O]=C.useState(!0),[V,H]=C.useState(!1),[U,W]=C.useState(null),G=C.useRef(null),K=C.useCallback(()=>void 0,[]),q=C.useCallback((e=!1)=>{e||O(!0),ee().then(e=>{v(e),O(!1)},()=>O(!1))},[]);C.useEffect(()=>{if(q(),c.available)return c.on(e=>{e.type===`history.changed`&&q(!0)})},[q]);let J=!!(a?.open&&a.query.trim().length>0),Y=C.useMemo(()=>E(_,a),[_,a?.open,a?.query,a?.matchCase,a?.regex]),X=[];for(let e of Y){let t=new Date(e.at),n=`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`,r=X[X.length-1];r?.key===n?r.items.push(e):X.push({key:n,at:e.at,items:[e]})}let Z=X.find(e=>e.key===U)??X[0],Q=J?Y.length:Z?.items.length??0,$=e=>{let t=new Date(e),n=new Date,r=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1),i=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate();return i(t,n)?h(`today`):i(t,r)?h(`yesterday`):t.toLocaleDateString()};C.useEffect(()=>{i?.(T?h(`scanning`):n(h,Q,`k_1_item`,`count_items`))},[T,Q,i,h]),S(G,J?a??null:null,`[data-search-block]`,K,[Y,J]),C.useEffect(()=>{f?.(J?Y.length:0)},[J,Y.length,f]);let ne=async()=>{H(!1),W(null),await te(),v([])},re=async(e,n)=>{if(!y(e.path))try{let[t]=await g([e.path]);if(!t?.exists){p(h(`the_path_no_longer_exists`));return}}catch{}t(e.path,n)};return D.jsxs(k,{children:[r&&w.createPortal(D.jsxs(D.Fragment,{children:[D.jsx(x,{}),D.jsx(b,{disabled:_.length===0,onClick:()=>H(!0),title:h(`clear_history`),type:`button`,children:D.jsx(l,{size:16})})]}),r),!T&&_.length===0?D.jsx(B,{children:h(`no_history_yet`)}):!T&&J&&Y.length===0?D.jsx(B,{children:h(`no_matching_items`)}):D.jsxs(A,{children:[!J&&D.jsx(j,{children:X.map(e=>D.jsxs(M,{$active:Z?.key===e.key,onClick:()=>W(e.key),title:$(e.at),type:`button`,children:[D.jsx(`span`,{children:$(e.at)}),D.jsx(N,{children:e.items.length})]},e.key))}),D.jsx(P,{ref:G,children:(J?Y:Z?.items??[]).map((t,n)=>D.jsxs(F,{"data-search-block":``,onClick:e=>void re(t,e.ctrlKey||e.metaKey),title:t.path,type:`button`,children:[D.jsx(I,{children:t.isDirectory?D.jsx(u,{size:16}):D.jsx(d,{size:16})}),D.jsx(L,{children:t.name}),D.jsx(R,{children:t.path}),D.jsx(z,{children:J?`${s(t.at)} ${e(t.at)}`:e(t.at)})]},`${t.path}-${t.at}-${n}`))})]}),D.jsx(m,{confirmLabel:h(`clear`),danger:!0,message:h(`history_clear_note`),onCancel:()=>H(!1),onConfirm:()=>void ne(),open:V,title:h(`clear_history`)})]})}var k=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-height: 0;
`,A=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,j=a.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 168px;
    flex-shrink: 0;
    overflow-y: auto;
    padding: 8px 6px 18px;
    border-right: 1px solid var(--border-color);
`,M=a.button`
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
`,N=a.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 9px;
`,P=a.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 8px 10px 22px;
`,F=a.button`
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
`,I=a.span`
    display: grid;
    place-items: center;
    color: var(--text-muted);
`,L=a.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-primary);
`,R=a.span`
    min-width: 0;
    overflow: hidden;
    font-family: var(--font-path), var(--font-cjk);
    font-size: 11px;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text-muted);
`,z=a.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,B=a.p`
    padding: 42px 24px;
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
`;export{O as HistoryView};