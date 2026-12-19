import{_n as e,ln as t,un as n,x as r}from"./panel-Co6G2Po3.js";import{u as i}from"./grouping-B1vOmMll.js";import{t as a}from"./SelectMenu-DS0X36fQ.js";function o(e){let t=i(e);return t===`image`||t===`video`}function s(e,t){if(e===`grid`)return`grid`;if(e===`list`||!t||t.length===0)return`list`;let n=0,r=0;for(let e of t)e.isDirectory||(n+=1,o(e.name)&&(r+=1));return n>0&&r/n>=.8?`grid`:`list`}var c=n();function l({sort:e,descending:n,options:i,onChange:o,onToggle:s}){let l=t();return(0,c.jsxs)(u,{onClick:e=>e.stopPropagation(),children:[(0,c.jsx)(d,{children:l(`sort_by`)}),(0,c.jsx)(a,{onChange:t=>{t!==e&&o(t)},options:i.map(e=>({value:e.id,label:l(e.label)})),value:e,width:148}),(0,c.jsxs)(f,{"aria-label":l(n?`descending`:`ascending`),onClick:s,title:l(n?`descending`:`ascending`),type:`button`,children:[(0,c.jsx)(r,{size:12,style:{transform:n?`rotate(180deg)`:void 0}}),l(n?`descending`:`ascending`)]})]})}var u=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 6px;
    margin-left: auto;
    min-width: 0;
`,d=e.span`
    color: var(--text-muted);
    font-size: 11px;
`,f=e.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 32px;
    padding: 0 9px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    svg {
        flex-shrink: 0;
        transition: transform 140ms ease;
    }

    &:hover {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`;export{s as n,l as t};