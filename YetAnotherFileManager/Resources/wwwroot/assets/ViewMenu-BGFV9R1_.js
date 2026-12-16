import{F as e,G as t,Ot as ee,ct as n,et as r,gn as i,ht as te,ln as ne,t as a,un as o,vn as s,wt as c,xn as l}from"./panel-C2XFgkgh.js";import{t as u}from"./GlobalTag-CkHuH53y.js";import{a as d,o as f}from"./inputs-D-E-QWJJ.js";import{l as p}from"./atoms-bhPFQihN.js";import{a as m,i as h,n as re,o as ie,r as ae,t as oe}from"./panelChrome-BS0zF6vY.js";import{n as g}from"./viewColumns-BrFq8i6A.js";var _=l(s(),1),v=o(),y=[13,10,12],b=6;function x({mode:e,active:t}){return(0,v.jsx)(S,{$on:t,children:e===`list`?(0,v.jsx)(C,{children:y.map((e,t)=>(0,v.jsxs)(w,{children:[(0,v.jsx)(T,{style:{width:e}}),(0,v.jsx)(E,{})]},t))}):(0,v.jsx)(D,{children:Array.from({length:b},(e,t)=>(0,v.jsx)(O,{},t))})})}var S=i.span`
    display: grid;
    grid-template: 1fr / 1fr;
    width: 34px;
    height: 24px;
    flex-shrink: 0;
    padding: 4px;
    overflow: hidden;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: 5px;
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: ${({$on:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;
`,C=i.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`,w=i.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`,T=i.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`,E=i.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`,D=i.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`,O=i.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`,k=[...g,{id:`linkTarget`,label:`link_target_after_the_name`}];function A({view:i,onChange:a,columns:o,columnList:s,onColumns:l,toggles:g,togglesTitle:y,showImages:b,onShowImages:S,global:C=!0,resetWidths:w=!0,listIconSize:T=!0,modeSwitch:E=!0,columnsPanel:D=!0,resetSizes:O,defaults:A,disabled:U,open:W,onOpenChange:le,shortcut:ue=``}){let G=ne(),[K,de]=(0,_.useState)(!1),q=W??K,J=le??de,Y=(0,_.useRef)(null);p(Y,()=>J(!1),{enabled:q,escape:!0}),(0,_.useEffect)(()=>{U&&J(!1)},[U]);let X=s??k,Z=o??i?.columns??[],fe=i!==void 0&&a!==void 0,Q=O?.iconSize??A?.iconSize??16,$=O?.gridSize??A?.gridSize??120,pe=e=>{let t=new Set(Z);t.has(e)?t.delete(e):t.add(e),l?.(X.map(e=>e.id).filter(e=>t.has(e)))};return(0,v.jsxs)(se,{ref:Y,children:[(0,v.jsx)(ie,{$active:q,"data-shortcut":ue||void 0,disabled:U,onClick:()=>J(!q),title:G(`view`),type:`button`,children:i?.mode===`grid`?(0,v.jsx)(r,{size:14}):(0,v.jsx)(n,{size:14})}),q&&(0,v.jsxs)(h,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,v.jsxs)(ae,{children:[(0,v.jsxs)(m,{children:[(0,v.jsx)(te,{size:12}),G(`view`)]}),(0,v.jsx)(re,{onClick:()=>J(!1),title:G(`close`),type:`button`,children:(0,v.jsx)(e,{size:10})})]}),(0,v.jsxs)(oe,{$gap:`8px`,$padding:`10px 12px 12px`,children:[fe&&(0,v.jsxs)(v.Fragment,{children:[E&&(0,v.jsxs)(ce,{children:[(0,v.jsxs)(M,{$on:i.mode===`list`,onClick:()=>a({mode:`list`}),type:`button`,children:[(0,v.jsx)(x,{active:i.mode===`list`,mode:`list`}),G(`list`)]}),(0,v.jsxs)(M,{$on:i.mode===`grid`,onClick:()=>a({mode:`grid`}),type:`button`,children:[(0,v.jsx)(x,{active:i.mode===`grid`,mode:`grid`}),G(`grid`)]})]}),(0,v.jsxs)(j,{children:[T&&(0,v.jsxs)(L,{children:[(0,v.jsxs)(z,{children:[(0,v.jsx)(n,{size:11}),G(`list_icon_size`),(0,v.jsxs)(B,{children:[i.iconSize,`px`]})]}),(0,v.jsxs)(R,{children:[(0,v.jsx)(d,{$fill:f(i.iconSize,16,48),"aria-label":G(`list_icon_size`),max:48,min:16,onChange:e=>a({iconSize:Number(e.target.value)}),step:2,type:`range`,value:i.iconSize}),(0,v.jsx)(I,{"aria-label":G(`reset`),disabled:i.iconSize===Q,onClick:()=>a({iconSize:Q}),title:G(`reset`),type:`button`,children:(0,v.jsx)(c,{size:11})})]})]}),(0,v.jsxs)(L,{children:[(0,v.jsxs)(z,{children:[(0,v.jsx)(r,{size:11}),G(`grid_size`),(0,v.jsxs)(B,{children:[i.gridSize,`px`]})]}),(0,v.jsxs)(R,{children:[(0,v.jsx)(d,{$fill:f(i.gridSize,100,260),"aria-label":G(`grid_size`),max:260,min:100,onChange:e=>a({gridSize:Number(e.target.value)}),step:4,type:`range`,value:i.gridSize}),(0,v.jsx)(I,{"aria-label":G(`reset`),disabled:i.gridSize===$,onClick:()=>a({gridSize:$}),title:G(`reset`),type:`button`,children:(0,v.jsx)(c,{size:11})})]})]})]})]}),D&&(0,v.jsxs)(j,{children:[(0,v.jsxs)(N,{children:[(0,v.jsxs)(P,{children:[(0,v.jsx)(ee,{size:11}),G(`columns`)]}),C&&(0,v.jsx)(u,{}),w&&(0,v.jsx)(F,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:G(`reset_column_widths`),type:`button`,children:G(`reset_widths`)})]}),(0,v.jsx)(V,{children:X.map(e=>(0,v.jsxs)(H,{children:[(0,v.jsx)(`input`,{checked:Z.includes(e.id),onChange:()=>pe(e.id),type:`checkbox`}),(0,v.jsx)(`span`,{children:G(e.label)})]},e.id))})]}),g&&g.length>0&&(0,v.jsxs)(j,{children:[y&&(0,v.jsx)(N,{children:(0,v.jsxs)(P,{children:[(0,v.jsx)(t,{size:11}),G(y)]})}),(0,v.jsx)(V,{children:g.map(e=>(0,v.jsxs)(H,{children:[(0,v.jsx)(`input`,{checked:e.checked,onChange:t=>e.onChange(t.currentTarget.checked),type:`checkbox`}),(0,v.jsx)(`span`,{children:e.label})]},e.id))})]}),b!==void 0&&S!==void 0&&(0,v.jsxs)(j,{children:[(0,v.jsxs)(N,{children:[(0,v.jsxs)(P,{children:[(0,v.jsx)(t,{size:11}),G(`preview_panel`)]}),C&&(0,v.jsx)(u,{})]}),(0,v.jsxs)(H,{children:[(0,v.jsx)(`input`,{checked:b,onChange:e=>S(e.currentTarget.checked),type:`checkbox`}),(0,v.jsx)(`span`,{children:G(`preview_under_the_list`)})]})]})]})]})]})}var se=i.div`
    position: relative;
    display: flex;
    height: 100%;
`,j=i.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${a}
`,ce=i.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,M=i.button`
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex: 1;
    padding: 6px;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    font-weight: ${({$on:e})=>e?600:500};
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,N=i.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,P=i.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,F=i.button`
    margin-left: auto;
    padding: 2px 8px;
    border: 1px solid var(--border-color);
    border-radius: 999px;
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    letter-spacing: 0;
    text-transform: none;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,I=i(F)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,L=i.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,R=i.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,z=i.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,B=i.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,V=i.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,H=i.label`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    padding: 4px 5px;
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    font-size: 11px;
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease;
    ${({$wide:e})=>e?`grid-column: 1 / -1;`:``}

    span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    input {
        display: grid;
        flex-shrink: 0;
        place-items: center;
        width: 14px;
        height: 14px;
        margin: 0;
        border: 1px solid var(--border-color-hover);
        border-radius: 4px;
        background: rgba(var(--bg-rgb), 0.55);
        cursor: pointer;
        transition: background 120ms ease, border-color 120ms ease;
        appearance: none;
        -webkit-appearance: none;

        &::after {
            content: "";
            width: 7px;
            height: 4px;
            border-bottom: 1.7px solid var(--selection-ink, #fff);
            border-left: 1.7px solid var(--selection-ink, #fff);
            opacity: 0;
            transform: rotate(-45deg) translateY(-1px);
        }

        &:checked {
            border-color: var(--accent-primary);
            background: var(--accent-primary);

            &::after {
                opacity: 1;
            }
        }

        &:focus-visible {
            outline: 2px solid var(--border-color-focus);
            outline-offset: 1px;
        }
    }

    &:hover {
        background: rgba(var(--accent-rgb), 0.10);
        color: var(--text-primary);
    }
`;export{A as t};