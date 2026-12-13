import{A as e,k as t}from"./dist-CYaT4qoF.js";import{n,u as r}from"./panel-B7GEJYAG.js";var i=t`
    min-width: 84px;
    padding: 7px 12px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,a=e.button`
    ${i}
    border-color: var(--border-color);
    background: var(--bg-input);
    color: var(--text-secondary);

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,o=e(a)`
    border-color: rgba(var(--accent-rgb), 0.45);
    background: rgba(var(--accent-rgb), 0.18);
    color: var(--text-primary);
`,s=e(a)`
    border-color: rgba(248, 113, 113, 0.5);
    background: rgba(248, 113, 113, 0.16);
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.8);
        color: #fecaca;
    }
`,c=e.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }

    svg {
        width: 12px;
        height: 12px;
    }
`,l=e.button`
    padding: 7px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,u=e.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(248, 113, 113, 0.14);
        color: #fca5a5;
    }
`,d=e.button`
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid ${({$tone:e})=>e===`danger`?`var(--border-color)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$tone:e})=>e===`danger`?`var(--bg-input)`:`transparent`};
    color: ${({$tone:e})=>e===`danger`?`var(--text-secondary)`:`var(--text-muted)`};
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover {
        border-color: ${({$tone:e})=>e===`danger`?`rgba(248, 113, 113, 0.5)`:`var(--border-color)`};
        background: ${({$tone:e})=>e===`danger`?`rgba(248, 113, 113, 0.12)`:`var(--bg-card-hover)`};
        color: ${({$tone:e})=>e===`danger`?`#fca5a5`:`var(--text-primary)`};
    }
`,f=e.div`
    ${n}
    z-index: ${({$zIndex:e})=>e};
    display: grid;
    place-items: center;
    padding: 24px;
`,p=e.div`
    padding: 18px 18px 14px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
    ${r}
`,m=e.h2`
    margin: 0 0 8px;
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 600;
`,h=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
`;export{d as a,o as c,a as d,m as i,u as l,p as n,s as o,f as r,l as s,h as t,c as u};