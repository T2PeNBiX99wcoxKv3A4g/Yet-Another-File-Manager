import{Fi as e,Ni as t,Si as n,Zt as r,ki as i,nt as a,xi as o}from"./scrollbars-6M1_Fk_3.js";import{Et as s,Tt as c}from"./main-eQu2ZRDE.js";var l=e(t(),1),u=`/assets/attributions-E5Raw3kH.json`,d=n(),f=i.div`
    display: flex;
    flex-direction: column;
    width: min(920px, 100%);
    max-height: min(680px, 100%);
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
`,p=i.header`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;
    padding: 16px 18px 14px;
    border-bottom: 1px solid var(--border-color);
`,m=i(s)`
    margin: 0;
    font-size: 13px;
`,h=i.p`
    margin: 4px 0 0;
    max-width: 620px;
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,g=i.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,_=i.nav`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 250px;
    flex-shrink: 0;
    padding: 8px;
    border-right: 1px solid var(--border-color);
    overflow-y: auto;
`,v=i.button`
    display: flex;
    flex-direction: column;
    gap: 1px;
    width: 100%;
    padding: 7px 9px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: background 130ms ease, color 130ms ease;

    &:hover {
        background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.18)`:`var(--bg-card-hover)`};
        color: var(--text-primary);
    }
`,y=i.span`
    font-size: 11px;
    font-weight: 600;
    word-break: break-word;
`,b=i.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,x=i.article`
    flex: 1;
    min-width: 0;
    padding: 16px 18px 20px;
    overflow-y: auto;
`,S=i.div`
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 10px;
    margin-bottom: 10px;
`,C=i.h3`
    margin: 0;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-primary);
`,w=i.pre`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.6;
    color: var(--text-secondary);
    white-space: pre-wrap;
    word-break: break-word;
`,T=e=>[e.version,e.license].filter(Boolean).join(` · `);function E({onClose:e}){let t=o(),[n,i]=l.useState(null),[s,E]=l.useState(0);l.useEffect(()=>{let e=!0;return fetch(u).then(e=>e.ok?e.json():[]).then(t=>{e&&i(t)},()=>{e&&i([])}),()=>{e=!1}},[]);let D=n??[],O=D[s]??D[0];return l.useEffect(()=>{let t=t=>{t.key===`Escape`&&e()};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e]),d.jsx(c,{$zIndex:80,onClick:e,children:d.jsxs(f,{onClick:e=>e.stopPropagation(),role:`dialog`,children:[d.jsxs(p,{children:[d.jsxs(`div`,{children:[d.jsx(m,{children:t(`open_source_attribution`)}),d.jsx(h,{children:t(`this_app_ships_count_open_source_projects_pick_one_to_read_its_whole_licence`,{count:D.length})})]}),d.jsx(a,{$tone:`danger`,onClick:e,title:t(`close`),type:`button`,children:d.jsx(r,{size:12})})]}),d.jsxs(g,{children:[d.jsx(_,{children:D.map((e,t)=>d.jsxs(v,{$active:t===s,onClick:()=>E(t),type:`button`,children:[d.jsx(y,{children:e.name}),d.jsx(b,{children:T(e)})]},e.name+`@`+e.version))}),O&&d.jsxs(x,{children:[d.jsxs(S,{children:[d.jsx(C,{children:O.name}),d.jsx(b,{children:T(O)})]}),d.jsx(w,{children:O.text})]})]})]})})}export{E as AttributionDialog};