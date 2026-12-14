import{F as e,_n as t,ln as n,un as r,vn as i,xn as a}from"./panel-AAnf0LTj.js";import{X as o}from"./scrollbars-BR8qbMB9.js";import{i as s,r as c}from"./dialog-CwvQEDuv.js";var l=a(i(),1),u=`/assets/attributions-BldIQdUQ.json`,d=r(),f=t.div`
    display: flex;
    flex-direction: column;
    width: min(920px, 100%);
    max-height: min(680px, 100%);
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
`,p=t.header`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;
    padding: 16px 18px 14px;
    border-bottom: 1px solid var(--border-color);
`,m=t(s)`
    margin: 0;
    font-size: 13px;
`,h=t.p`
    margin: 4px 0 0;
    max-width: 620px;
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,g=t.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,_=t.nav`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 250px;
    flex-shrink: 0;
    padding: 8px;
    border-right: 1px solid var(--border-color);
    overflow-y: auto;
`,v=t.button`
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
`,y=t.span`
    font-size: 11px;
    font-weight: 600;
    word-break: break-word;
`,b=t.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,x=t.article`
    flex: 1;
    min-width: 0;
    padding: 16px 18px 20px;
    overflow-y: auto;
`,S=t.div`
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 10px;
    margin-bottom: 10px;
`,C=t.h3`
    margin: 0;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-primary);
`,w=t.pre`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.6;
    color: var(--text-secondary);
    white-space: pre-wrap;
    word-break: break-word;
`,T=e=>[e.version,e.license].filter(Boolean).join(` · `);function E({onClose:t}){let r=n(),[i,a]=(0,l.useState)(null),[s,E]=(0,l.useState)(0);(0,l.useEffect)(()=>{let e=!0;return fetch(u).then(e=>e.ok?e.json():[]).then(t=>{e&&a(t)},()=>{e&&a([])}),()=>{e=!1}},[]);let D=i??[],O=D[s]??D[0];return(0,l.useEffect)(()=>{let e=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[t]),(0,d.jsx)(c,{$zIndex:80,onClick:t,children:(0,d.jsxs)(f,{onClick:e=>e.stopPropagation(),role:`dialog`,children:[(0,d.jsxs)(p,{children:[(0,d.jsxs)(`div`,{children:[(0,d.jsx)(m,{children:r(`open_source_attribution`)}),(0,d.jsx)(h,{children:r(`this_app_ships_count_open_source_projects_pick_one_to_read_its_whole_licence`,{count:D.length})})]}),(0,d.jsx)(o,{$tone:`danger`,onClick:t,title:r(`close`),type:`button`,children:(0,d.jsx)(e,{size:12})})]}),(0,d.jsxs)(g,{children:[(0,d.jsx)(_,{children:D.map((e,t)=>(0,d.jsxs)(v,{$active:t===s,onClick:()=>E(t),type:`button`,children:[(0,d.jsx)(y,{children:e.name}),(0,d.jsx)(b,{children:T(e)})]},e.name+`@`+e.version))}),O&&(0,d.jsxs)(x,{children:[(0,d.jsxs)(S,{children:[(0,d.jsx)(C,{children:O.name}),(0,d.jsx)(b,{children:T(O)})]}),(0,d.jsx)(w,{children:O.text})]})]})]})})}export{E as AttributionDialog};