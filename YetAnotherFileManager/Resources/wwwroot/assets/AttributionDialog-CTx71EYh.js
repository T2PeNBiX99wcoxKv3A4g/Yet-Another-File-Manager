import{_n as e,an as t,j as n,mn as r,on as i,pn as a}from"./panel-CBwC6A6q.js";import{Y as o}from"./scrollbars-BVA_lirt.js";import{i as s,r as c}from"./dialog-CKLJFROV.js";var l=e(r(),1),u=`/assets/attributions-DSj4pXOB.json`,d=i(),f=a.div`
    display: flex;
    flex-direction: column;
    width: min(920px, 100%);
    max-height: min(680px, 100%);
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
`,p=a.header`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;
    padding: 16px 18px 14px;
    border-bottom: 1px solid var(--border-color);
`,m=a(s)`
    margin: 0;
    font-size: 13px;
`,h=a.p`
    margin: 4px 0 0;
    max-width: 620px;
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,g=a.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,_=a.nav`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 250px;
    flex-shrink: 0;
    padding: 8px;
    border-right: 1px solid var(--border-color);
    overflow-y: auto;
`,v=a.button`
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
`,y=a.span`
    font-size: 11px;
    font-weight: 600;
    word-break: break-word;
`,b=a.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,x=a.article`
    flex: 1;
    min-width: 0;
    padding: 16px 18px 20px;
    overflow-y: auto;
`,S=a.div`
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 10px;
    margin-bottom: 10px;
`,C=a.h3`
    margin: 0;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-primary);
`,w=a.pre`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.6;
    color: var(--text-secondary);
    white-space: pre-wrap;
    word-break: break-word;
`,T=e=>[e.version,e.license].filter(Boolean).join(` · `);function E({onClose:e}){let r=t(),[i,a]=(0,l.useState)(null),[s,E]=(0,l.useState)(0);(0,l.useEffect)(()=>{let e=!0;return fetch(u).then(e=>e.ok?e.json():[]).then(t=>{e&&a(t)},()=>{e&&a([])}),()=>{e=!1}},[]);let D=i??[],O=D[s]??D[0];return(0,l.useEffect)(()=>{let t=t=>{t.key===`Escape`&&e()};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e]),(0,d.jsx)(c,{$zIndex:80,onClick:e,children:(0,d.jsxs)(f,{onClick:e=>e.stopPropagation(),role:`dialog`,children:[(0,d.jsxs)(p,{children:[(0,d.jsxs)(`div`,{children:[(0,d.jsx)(m,{children:r(`open_source_attribution`)}),(0,d.jsx)(h,{children:r(`this_app_ships_count_open_source_projects_pick_one_to_read_its_whole_licence`,{count:D.length})})]}),(0,d.jsx)(o,{$tone:`danger`,onClick:e,title:r(`close`),type:`button`,children:(0,d.jsx)(n,{size:12})})]}),(0,d.jsxs)(g,{children:[(0,d.jsx)(_,{children:D.map((e,t)=>(0,d.jsxs)(v,{$active:t===s,onClick:()=>E(t),type:`button`,children:[(0,d.jsx)(y,{children:e.name}),(0,d.jsx)(b,{children:T(e)})]},e.name+`@`+e.version))}),O&&(0,d.jsxs)(x,{children:[(0,d.jsxs)(S,{children:[(0,d.jsx)(C,{children:O.name}),(0,d.jsx)(b,{children:T(O)})]}),(0,d.jsx)(w,{children:O.text})]})]})]})})}export{E as AttributionDialog};