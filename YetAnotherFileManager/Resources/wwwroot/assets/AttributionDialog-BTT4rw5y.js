import{A as e,C as t,P as n,S as r,j as i}from"./dist-CYaT4qoF.js";import{j as a,n as o}from"./panel-B7GEJYAG.js";var s=n(i(),1),c=`/assets/attributions-DSj4pXOB.json`,l=t(),u=e.div`
    ${o}
    z-index: 80;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
`,d=e.div`
    display: flex;
    flex-direction: column;
    width: min(920px, 100%);
    max-height: min(680px, 100%);
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background: var(--bg-elevated);
    box-shadow: var(--shadow-dialog);
    animation: attributionIn 180ms cubic-bezier(0.22, 1, 0.36, 1);

    @keyframes attributionIn {
        from {
            opacity: 0;
            transform: translateY(8px);
        }
        to {
            opacity: 1;
            transform: none;
        }
    }
`,f=e.header`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    flex-shrink: 0;
    padding: 16px 18px 14px;
    border-bottom: 1px solid var(--border-color);
`,p=e.h2`
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
`,m=e.p`
    margin: 4px 0 0;
    max-width: 620px;
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,h=e.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: rgba(248, 113, 113, 0.5);
        background: rgba(248, 113, 113, 0.12);
        color: #fca5a5;
    }
`,g=e.div`
    display: flex;
    flex: 1;
    min-height: 0;
`,_=e.nav`
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 250px;
    flex-shrink: 0;
    padding: 8px;
    border-right: 1px solid var(--border-color);
    overflow-y: auto;
`,v=e.button`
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
`,y=e.span`
    font-size: 11px;
    font-weight: 600;
    word-break: break-word;
`,b=e.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,x=e.article`
    flex: 1;
    min-width: 0;
    padding: 16px 18px 20px;
    overflow-y: auto;
`,S=e.div`
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 10px;
    margin-bottom: 10px;
`,C=e.h3`
    margin: 0;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-primary);
`,w=e.pre`
    margin: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    line-height: 1.6;
    color: var(--text-secondary);
    white-space: pre-wrap;
    word-break: break-word;
`,T=e=>[e.version,e.license].filter(Boolean).join(` · `);function E({onClose:e}){let t=r(),[n,i]=(0,s.useState)(null),[o,E]=(0,s.useState)(0);(0,s.useEffect)(()=>{let e=!0;return fetch(c).then(e=>e.ok?e.json():[]).then(t=>{e&&i(t)},()=>{e&&i([])}),()=>{e=!1}},[]);let D=n??[],O=D[o]??D[0];return(0,s.useEffect)(()=>{let t=t=>{t.key===`Escape`&&e()};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e]),(0,l.jsx)(u,{onClick:e,children:(0,l.jsxs)(d,{onClick:e=>e.stopPropagation(),role:`dialog`,children:[(0,l.jsxs)(f,{children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(p,{children:t(`open_source_attribution`)}),(0,l.jsx)(m,{children:t(`this_app_ships_count_open_source_projects_pick_one_to_read_its_whole_licence`,{count:D.length})})]}),(0,l.jsx)(h,{onClick:e,title:t(`close`),type:`button`,children:(0,l.jsx)(a,{size:12})})]}),(0,l.jsxs)(g,{children:[(0,l.jsx)(_,{children:D.map((e,t)=>(0,l.jsxs)(v,{$active:t===o,onClick:()=>E(t),type:`button`,children:[(0,l.jsx)(y,{children:e.name}),(0,l.jsx)(b,{children:T(e)})]},e.name+`@`+e.version))}),O&&(0,l.jsxs)(x,{children:[(0,l.jsxs)(S,{children:[(0,l.jsx)(C,{children:O.name}),(0,l.jsx)(b,{children:T(O)})]}),(0,l.jsx)(w,{children:O.text})]})]})]})})}export{E as AttributionDialog};