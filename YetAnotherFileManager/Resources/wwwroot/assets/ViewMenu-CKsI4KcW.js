import{Cn as e,Ct as t,H as n,It as r,Mt as i,On as a,Q as o,Tn as s,c,gn as l,hn as ee,ht as u,st as d}from"./buttons-BdGfPVuI.js";import{r as f}from"./scrollbars-CzGyfq-P.js";import{u as te}from"./SelectMenu-CF9l4Igi.js";import{a as p,o as m}from"./inputs-G4k1WIq_.js";import{a as ne,i as re,n as ie,o as ae,r as oe,t as se}from"./panelChrome-_VGCWini.js";import{t as h}from"./GlobalTag-R4ONwLa4.js";var g=l();function _({url:e,video:t,blur:n,saturation:r,brightness:i,bounds:a=null}){let o=`blur(${n}px) saturate(${r}%) brightness(${i}%)`;return(0,g.jsxs)(v,{$bounds:a,"aria-hidden":!0,children:[t?(0,g.jsx)(b,{autoPlay:!0,loop:!0,muted:!0,playsInline:!0,src:e,style:{filter:o}}):(0,g.jsx)(y,{src:e,style:{filter:o}}),(0,g.jsx)(x,{})]})}var v=e.div`
    position: absolute;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    ${({$bounds:e})=>e?`left: ${e.left}px; top: ${e.top}px; width: ${e.width}px; height: ${e.height}px;`:`inset: 0;`}
`,y=e.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,b=e.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.06);
`,x=e.div`
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(var(--bg-rgb), 0.28), rgba(var(--bg-rgb), 0.5)),
    radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.08), transparent 60%);

    /* The light artwork is drawn pale already, so it only keeps a faint accent glow. */
    html[data-theme="light"] & {
        background: radial-gradient(1200px 700px at 20% 0%, rgba(var(--accent-secondary-rgb), 0.06), transparent 60%);
    }
`,S=a(s(),1),C=[13,10,12],w=6;function T({mode:e,active:t}){return(0,g.jsx)(E,{$on:t,children:e===`list`?(0,g.jsx)(D,{children:C.map((e,t)=>(0,g.jsxs)(O,{children:[(0,g.jsx)(k,{style:{width:e}}),(0,g.jsx)(A,{})]},t))}):(0,g.jsx)(j,{children:Array.from({length:w},(e,t)=>(0,g.jsx)(M,{},t))})})}var E=e.span`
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
`,D=e.span`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
`,O=e.span`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    height: 2px;
`,k=e.i`
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.85;
`,A=e.i`
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    opacity: 0.45;
`,j=e.span`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 1fr;
    gap: 2px;
`,M=e.i`
    border-radius: 1.5px;
    background: currentColor;
    opacity: 0.75;
`,ce=[...f,{id:`linkTarget`,label:`link_target_after_the_name`}];function N({view:e,onChange:a,columns:s,columnList:c,onColumns:l,toggles:f,togglesTitle:_,showImages:v,onShowImages:y,global:b=!0,resetWidths:x=!0,listIconSize:C=!0,modeSwitch:w=!0,columnsPanel:E=!0,resetSizes:D,defaults:O,disabled:k,open:A,onOpenChange:j,shortcut:M=``}){let N=ee(),[de,K]=(0,S.useState)(!1),q=A??de,J=j??K,Y=(0,S.useRef)(null);te(Y,()=>J(!1),{enabled:q,escape:!0}),(0,S.useEffect)(()=>{k&&J(!1)},[k]);let X=c??ce,Z=s??e?.columns??[],fe=e!==void 0&&a!==void 0,Q=D?.iconSize??O?.iconSize??16,$=D?.gridSize??O?.gridSize??120,pe=e=>{let t=new Set(Z);t.has(e)?t.delete(e):t.add(e),l?.(X.map(e=>e.id).filter(e=>t.has(e)))};return(0,g.jsxs)(le,{ref:Y,children:[(0,g.jsx)(ae,{$active:q,"data-shortcut":M||void 0,disabled:k,onClick:()=>J(!q),title:N(`view`),type:`button`,children:e?.mode===`grid`?(0,g.jsx)(d,{size:14}):(0,g.jsx)(u,{size:14})}),q&&(0,g.jsxs)(re,{$maxHeight:`min(600px, calc(100vh - 60px))`,$width:`320px`,children:[(0,g.jsxs)(oe,{children:[(0,g.jsxs)(ne,{children:[(0,g.jsx)(t,{size:12}),N(`view`)]}),(0,g.jsx)(ie,{onClick:()=>J(!1),title:N(`close`),type:`button`,children:(0,g.jsx)(n,{size:10})})]}),(0,g.jsxs)(se,{$gap:`8px`,$padding:`10px 12px 12px`,children:[fe&&(0,g.jsxs)(g.Fragment,{children:[w&&(0,g.jsxs)(ue,{children:[(0,g.jsxs)(F,{$on:e.mode===`list`,onClick:()=>a({mode:`list`}),type:`button`,children:[(0,g.jsx)(T,{active:e.mode===`list`,mode:`list`}),N(`list`)]}),(0,g.jsxs)(F,{$on:e.mode===`grid`,onClick:()=>a({mode:`grid`}),type:`button`,children:[(0,g.jsx)(T,{active:e.mode===`grid`,mode:`grid`}),N(`grid`)]})]}),(0,g.jsxs)(P,{children:[C&&(0,g.jsxs)(B,{children:[(0,g.jsxs)(H,{children:[(0,g.jsx)(u,{size:11}),N(`list_icon_size`),(0,g.jsxs)(U,{children:[e.iconSize,`px`]})]}),(0,g.jsxs)(V,{children:[(0,g.jsx)(p,{$fill:m(e.iconSize,16,48),"aria-label":N(`list_icon_size`),max:48,min:16,onChange:e=>a({iconSize:Number(e.target.value)}),step:2,type:`range`,value:e.iconSize}),(0,g.jsx)(z,{"aria-label":N(`reset`),disabled:e.iconSize===Q,onClick:()=>a({iconSize:Q}),title:N(`reset`),type:`button`,children:(0,g.jsx)(i,{size:11})})]})]}),(0,g.jsxs)(B,{children:[(0,g.jsxs)(H,{children:[(0,g.jsx)(d,{size:11}),N(`grid_size`),(0,g.jsxs)(U,{children:[e.gridSize,`px`]})]}),(0,g.jsxs)(V,{children:[(0,g.jsx)(p,{$fill:m(e.gridSize,100,260),"aria-label":N(`grid_size`),max:260,min:100,onChange:e=>a({gridSize:Number(e.target.value)}),step:4,type:`range`,value:e.gridSize}),(0,g.jsx)(z,{"aria-label":N(`reset`),disabled:e.gridSize===$,onClick:()=>a({gridSize:$}),title:N(`reset`),type:`button`,children:(0,g.jsx)(i,{size:11})})]})]})]})]}),E&&(0,g.jsxs)(P,{children:[(0,g.jsxs)(I,{children:[(0,g.jsxs)(L,{children:[(0,g.jsx)(r,{size:11}),N(`columns`)]}),b&&(0,g.jsx)(h,{}),x&&(0,g.jsx)(R,{onClick:()=>window.dispatchEvent(new Event(`yafm.reset-column-widths`)),title:N(`reset_column_widths`),type:`button`,children:N(`reset_widths`)})]}),(0,g.jsx)(W,{children:X.map(e=>(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:Z.includes(e.id),onChange:()=>pe(e.id),type:`checkbox`}),(0,g.jsx)(`span`,{children:N(e.label)})]},e.id))})]}),f&&f.length>0&&(0,g.jsxs)(P,{children:[_&&(0,g.jsx)(I,{children:(0,g.jsxs)(L,{children:[(0,g.jsx)(o,{size:11}),N(_)]})}),(0,g.jsx)(W,{children:f.map(e=>(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:e.checked,onChange:t=>e.onChange(t.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:e.label})]},e.id))})]}),v!==void 0&&y!==void 0&&(0,g.jsxs)(P,{children:[(0,g.jsxs)(I,{children:[(0,g.jsxs)(L,{children:[(0,g.jsx)(o,{size:11}),N(`preview_panel`)]}),b&&(0,g.jsx)(h,{})]}),(0,g.jsxs)(G,{children:[(0,g.jsx)(`input`,{checked:v,onChange:e=>y(e.currentTarget.checked),type:`checkbox`}),(0,g.jsx)(`span`,{children:N(`preview_under_the_list`)})]})]})]})]})]})}var le=e.div`
    position: relative;
    display: flex;
    height: 100%;
`,P=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 9px 10px;
    ${c}
`,ue=e.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,F=e.button`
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
`,I=e.div`
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 1px;
`,L=e.span`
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
`,R=e.button`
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
`,z=e(R)`
    padding: 3px 7px;
    line-height: 0;

    svg {
        display: block;
    }
`,B=e.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`,V=e.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,H=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-secondary);
    font-size: 11px;

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,U=e.span`
    margin-left: auto;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 10px;
`,W=e.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 6px;
`,G=e.label`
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
`;export{_ as n,N as t};